import { isEnquiryCategory, validateContact, type ContactDraft } from "@/lib/domain/contact";
import { contactPersistenceMode, hashEnquiryPayload, saveEnquiry } from "@/lib/server/contact-store";

const hits = new Map<string, number[]>();

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return json({ ok: false, formError: "This enquiry was not saved." }, 403);
  }
  if (contactPersistenceMode() !== "file") {
    return json(
      {
        ok: false,
        formError: "This enquiry was not saved. Private storage is not configured, so nothing was stored.",
      },
      503,
    );
  }
  if (limited(clientKey(request))) {
    return json(
      {
        ok: false,
        formError: "This enquiry was not saved. Too many attempts from this network. Your message is still in the form.",
      },
      429,
    );
  }

  const length = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(length) && length > 32_000) {
    return json({ ok: false, formError: "This enquiry was not saved. The message is too large." }, 413);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, formError: "This enquiry was not saved. The form could not be read." }, 400);
  }
  if (!body || typeof body !== "object") {
    return json({ ok: false, formError: "This enquiry was not saved." }, 400);
  }

  const record = body as Record<string, unknown>;
  if (String(record.company ?? "").trim()) {
    return json({ ok: false, formError: "This enquiry was not saved." }, 400);
  }

  const idempotencyKey = String(record.idempotencyKey ?? "");
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(idempotencyKey)) {
    return json(
      { ok: false, formError: "This enquiry was not saved. Reload the page and start again." },
      400,
    );
  }

  const draft: ContactDraft = {
    name: String(record.name ?? ""),
    email: String(record.email ?? ""),
    phone: String(record.phone ?? ""),
    category: String(record.category ?? ""),
    message: String(record.message ?? ""),
  };
  const fieldErrors = validateContact(draft);
  if (Object.keys(fieldErrors).length > 0) {
    return json(
      {
        ok: false,
        formError: "The enquiry was not saved. Correct the fields and try again.",
        fieldErrors,
      },
      422,
    );
  }
  if (!isEnquiryCategory(draft.category)) {
    return json({ ok: false, formError: "The enquiry was not saved.", fieldErrors }, 422);
  }

  const payload = {
    idempotencyKey,
    name: draft.name.trim(),
    email: draft.email.trim(),
    phone: draft.phone.trim(),
    category: draft.category,
    message: draft.message.trim(),
  };

  try {
    const saved = await saveEnquiry(payload, hashEnquiryPayload(payload));
    return json({ ok: true, reference: saved.reference }, 200);
  } catch (error) {
    if (error instanceof Error && error.name === "IdempotencyConflict") {
      return json(
        {
          ok: false,
          formError:
            "This page was already used for a different enquiry. Reload it before sending again. Nothing new was saved.",
        },
        409,
      );
    }
    return json(
      {
        ok: false,
        formError: "The enquiry was not saved. Your message is still in the form.",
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
