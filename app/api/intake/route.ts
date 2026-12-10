import { filePolicy, safeFileName, sniffDocument, type DocumentRole } from "@/lib/domain/files";
import { firstInvalidStep, validateIntake, type IntakeDraft, type ProjectStage } from "@/lib/domain/intake";
import { hashIntakePayload, intakePersistenceMode, saveIntake, type NewIntakeFile } from "@/lib/server/intake-store";

const roles = new Set<DocumentRole>(["quote", "drawings", "breakdown", "cost-record"]);
const stages = new Set<ProjectStage>(["quote", "drawings", "underway"]);
const hits = new Map<string, number[]>();

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return json({ ok: false, formError: "This request was not saved." }, 403);
  }
  if (intakePersistenceMode() !== "file") {
    return json(
      {
        ok: false,
        formError: "This request was not saved. Private storage is not configured, so nothing was stored.",
      },
      503,
    );
  }
  if (limited(clientKey(request))) {
    return json(
      {
        ok: false,
        formError: "This request was not saved. Too many attempts from this network. Your entries are still in the form.",
      },
      429,
    );
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, formError: "The upload could not be read. Nothing was saved." }, 400);
  }

  if (String(form.get("company") ?? "").trim()) {
    return json({ ok: false, formError: "This request was not saved." }, 400);
  }

  const idempotencyKey = String(form.get("idempotencyKey") ?? "");
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(idempotencyKey)) {
    return json(
      { ok: false, formError: "This request was not saved. Reload the page and start again." },
      400,
    );
  }

  const stageValue = String(form.get("stage") ?? "");
  const draft: IntakeDraft = {
    state: String(form.get("state") ?? ""),
    city: String(form.get("city") ?? ""),
    projectType: String(form.get("projectType") ?? ""),
    projectTypeDetail: String(form.get("projectTypeDetail") ?? ""),
    stage: stages.has(stageValue as ProjectStage) ? (stageValue as ProjectStage) : "",
    concern: String(form.get("concern") ?? ""),
    scopeDescription: String(form.get("scopeDescription") ?? ""),
    currentBudget: String(form.get("currentBudget") ?? ""),
    name: String(form.get("name") ?? ""),
    email: String(form.get("email") ?? ""),
    phone: String(form.get("phone") ?? ""),
    documentUseAccepted: form.get("documentUseAccepted") === "yes",
    files: [],
  };

  const uploads = form.getAll("file");
  const declaredRoles = form.getAll("fileRole");
  if (uploads.length !== declaredRoles.length) {
    return json({ ok: false, formError: "The files could not be matched to the form. Nothing was saved.", step: 2 }, 400);
  }

  const storedFiles: NewIntakeFile[] = [];
  for (let index = 0; index < uploads.length; index += 1) {
    const upload = uploads[index];
    const role = String(declaredRoles[index] ?? "");
    if (!(upload instanceof File) || !roles.has(role as DocumentRole)) {
      return json({ ok: false, formError: "A file was missing or had an unknown role. Nothing was saved.", step: 2 }, 400);
    }
    const bytes = new Uint8Array(await upload.arrayBuffer());
    try {
      const sniffed = sniffDocument(upload.name, bytes);
      storedFiles.push({
        role: role as DocumentRole,
        originalName: safeFileName(upload.name),
        mediaType: sniffed.mediaType,
        bytes,
      });
      draft.files.push({ role: role as DocumentRole, name: upload.name, byteLength: bytes.byteLength });
    } catch (error) {
      const reason = error instanceof Error ? error.message : "The file was not accepted.";
      return json(
        {
          ok: false,
          formError: `${safeFileName(upload.name)}: ${reason} Nothing was saved.`,
          fieldErrors: { files: reason },
          step: 2,
        },
        422,
      );
    }
  }

  if (draft.files.length > filePolicy.maxFiles) {
    return json({ ok: false, formError: "Too many files. Nothing was saved.", fieldErrors: { files: "Too many files." }, step: 2 }, 422);
  }

  const fieldErrors = validateIntake(draft);
  if (Object.keys(fieldErrors).length > 0) {
    return json(
      {
        ok: false,
        formError: "The request was not saved. Correct the fields and try again.",
        fieldErrors,
        step: firstInvalidStep(fieldErrors),
      },
      422,
    );
  }

  const payload = {
    idempotencyKey,
    contact: {
      name: draft.name.trim(),
      email: draft.email.trim(),
      phone: draft.phone.trim(),
    },
    project: {
      state: draft.state.trim(),
      city: draft.city.trim(),
      projectType: draft.projectType,
      projectTypeDetail: draft.projectTypeDetail.trim(),
      stage: draft.stage as ProjectStage,
      concern: draft.concern.trim(),
      scopeDescription: draft.scopeDescription.trim(),
      currentBudget: draft.currentBudget.trim(),
    },
    files: storedFiles,
  };

  try {
    const saved = await saveIntake(payload, hashIntakePayload(payload));
    return json({ ok: true, reference: saved.reference }, 200);
  } catch (error) {
    if (error instanceof Error && error.name === "IdempotencyConflict") {
      return json(
        {
          ok: false,
          formError: "This page was already used for a different submission. Reload it before sending again. Nothing new was saved.",
        },
        409,
      );
    }
    return json(
      {
        ok: false,
        formError: "The request was not saved. The files were not kept. Your entries are still in the form.",
      },
      500,
    );
  }
}

function json(body: unknown, status: number) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function sameOrigin(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") return false;
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || "local";
}

function limited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < 60 * 60 * 1000);
  if (recent.length >= 8) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}
