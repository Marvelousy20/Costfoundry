"use client";

import { projectTypeLabel, projectTypes, projectStages } from "@/content/project-options";
import { nigerianStates } from "@/content/states";
import { FileUpload, type LocalFile } from "@/components/intake/file-upload";
import { Stepper } from "@/components/intake/stepper";
import { ErrorState } from "@/components/ui/error-state";
import { sniffDocument, filePolicy, type DocumentRole } from "@/lib/domain/files";
import {
  firstInvalidStep,
  validateIntake,
  type FieldErrors,
  type IntakeDraft,
  type ProjectStage,
} from "@/lib/domain/intake";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";

type ApiResult =
  | { ok: true; reference: string }
  | { ok: false; formError: string; fieldErrors?: FieldErrors; step?: 1 | 2 | 3 };

const stepFields: Record<1 | 2 | 3, Array<keyof FieldErrors>> = {
  1: ["state", "city", "projectType", "projectTypeDetail", "stage"],
  2: ["concern", "scopeDescription", "currentBudget", "files"],
  3: ["name", "email", "phone", "documentUseAccepted"],
};

export function IntakeWizard({
  initialStage,
  canSave,
  storageLabel,
}: {
  initialStage: ProjectStage | "";
  canSave: boolean;
  storageLabel: string;
}) {
  const router = useRouter();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [idempotencyKey] = useState(() => crypto.randomUUID());
  const [stateName, setStateName] = useState("");
  const [city, setCity] = useState("");
  const [projectType, setProjectType] = useState("");
  const [projectTypeDetail, setProjectTypeDetail] = useState("");
  const [stage, setStage] = useState<ProjectStage | "">(initialStage);
  const [concern, setConcern] = useState("");
  const [scopeDescription, setScopeDescription] = useState("");
  const [currentBudget, setCurrentBudget] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [files, setFiles] = useState<LocalFile[]>([]);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const formErrorId = useId();
  const companyRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (moved.current) headingRef.current?.focus();
  }, [step]);

  function go(next: 1 | 2 | 3) {
    moved.current = true;
    setStep(next);
  }

  function draft(): IntakeDraft {
    return {
      state: stateName,
      city,
      projectType,
      projectTypeDetail,
      stage,
      concern,
      scopeDescription,
      currentBudget,
      name,
      email,
      phone,
      documentUseAccepted: accepted,
      files: files
        .filter((file) => file.status !== "invalid")
        .map((file) => ({ role: file.role, name: file.file.name, byteLength: file.file.size })),
    };
  }

  function errorsOn(current: 1 | 2 | 3) {
    const all = validateIntake(draft());
    const picked: FieldErrors = {};
    for (const key of stepFields[current]) {
      if (all[key]) picked[key] = all[key];
    }
    return picked;
  }

  async function addFiles(role: DocumentRole, list: File[]) {
    const next: LocalFile[] = [];
    for (const file of list) {
      try {
        const bytes = new Uint8Array(await file.arrayBuffer());
        sniffDocument(file.name, bytes);
        next.push({ id: crypto.randomUUID(), file, role, status: "ready", progress: 0 });
        setStatus(`${file.name} added.`);
      } catch (error) {
        const message = error instanceof Error ? error.message : "This file was not accepted.";
        next.push({ id: crypto.randomUUID(), file, role, status: "invalid", message, progress: 0 });
        setStatus(`${file.name} was not accepted. ${message}`);
      }
    }
    setFiles((current) => [...current, ...next]);
  }

  async function replaceFile(id: string, file: File) {
    const current = files.find((item) => item.id === id);
    if (!current) return;
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      sniffDocument(file.name, bytes);
      setFiles((items) =>
        items.map((item) =>
          item.id === id ? { ...item, file, status: "ready", message: undefined, progress: 0 } : item,
        ),
      );
      setStatus(`${file.name} replaced the previous file.`);
    } catch (error) {
      const message = error instanceof Error ? error.message : "This file was not accepted.";
      setFiles((items) =>
        items.map((item) => (item.id === id ? { ...item, file, status: "invalid", message, progress: 0 } : item)),
      );
      setStatus(`${file.name} was not accepted. ${message}`);
    }
  }

  function continueStep() {
    const picked = errorsOn(step);
    setErrors(picked);
    if (Object.keys(picked).length > 0) {
      setStatus("Check the highlighted fields before continuing.");
      return;
    }
    if (files.some((file) => file.status === "invalid")) {
      setErrors({ files: "Remove or replace the files that could not be accepted." });
      setStatus("A file still needs to be replaced or removed.");
      return;
    }
    go((step + 1) as 2 | 3);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const all = validateIntake(draft());
    if (files.some((file) => file.status === "invalid")) {
      all.files = "Remove or replace the files that could not be accepted.";
    }
    if (Object.keys(all).length > 0) {
      setErrors(all);
      setFormError("");
      go(firstInvalidStep(all));
      setStatus("The request was not sent. Correct the fields and try again.");
      return;
    }
    if (!canSave) {
      setFormError("This request was not saved. Private storage is not configured, so nothing was stored.");
      return;
    }

    const body = new FormData();
    body.set("idempotencyKey", idempotencyKey);
    body.set("company", companyRef.current?.value ?? "");
    body.set("state", stateName);
    body.set("city", city);
    body.set("projectType", projectType);
    body.set("projectTypeDetail", projectTypeDetail);
    body.set("stage", stage);
    body.set("concern", concern);
    body.set("scopeDescription", scopeDescription);
    body.set("currentBudget", currentBudget);
    body.set("name", name);
    body.set("email", email);
    body.set("phone", phone);
    body.set("documentUseAccepted", "yes");
    for (const item of files.filter((file) => file.status === "ready" || file.status === "failed")) {
      body.append("file", item.file, item.file.name);
      body.append("fileRole", item.role);
    }

    setSubmitting(true);
    setFormError("");
    setFiles((items) =>
      items.map((item) => (item.status === "invalid" ? item : { ...item, status: "uploading", progress: 0 })),
    );
    setStatus("Uploading the request.");

    try {
      const result = await postIntake(body, (progress) => {
        setFiles((items) => items.map((item) => ({ ...item, progress })));
        setStatus(`Uploading, ${progress} percent.`);
      });
      if (result.ok) {
        setStatus(`Request ${result.reference} saved.`);
        router.push(`/request/confirmation?ref=${encodeURIComponent(result.reference)}`);
        return;
      }
      setFiles((items) =>
        items.map((item) =>
          item.status === "invalid"
            ? item
            : { ...item, status: "ready", message: "Last attempt was not saved.", progress: 0 },
        ),
      );
      setErrors(result.fieldErrors ?? {});
      setFormError(result.formError);
      if (result.step) go(result.step);
      setStatus(result.formError);
    } catch (error) {
      const message = error instanceof Error ? error.message : "The request was not saved.";
      setFiles((items) =>
        items.map((item) =>
          item.status === "invalid" ? item : { ...item, status: "ready", message, progress: 0 },
        ),
      );
      setFormError(message);
      setStatus(message);
    } finally {
      setSubmitting(false);
    }
  }

  const visibleFiles = (role: DocumentRole) => files.filter((file) => file.role === role);

  return (
    <form className="sheet relative p-5 md:p-8" onSubmit={onSubmit} noValidate>
      <p className="sr-only" aria-live="polite">
        {status}
      </p>
      <Stepper current={step} onSelect={(next) => (next < step ? go(next) : undefined)} />
      <h2 ref={headingRef} tabIndex={-1} className="mt-8 text-3xl outline-none">
        {step === 1 ? "The project" : step === 2 ? "The documents" : "Your details"}
      </h2>
      <p className="meta mt-2">{storageLabel}</p>
      {formError ? (
        <div className="mt-4">
          <ErrorState title="Nothing was saved">
            <p id={formErrorId} className="m-0">
              {formError}
            </p>
          </ErrorState>
        </div>
      ) : null}

      {step === 1 ? (
        <div className="mt-6 grid gap-5">
          <label className="field">
            <span>State</span>
            <select value={stateName} onChange={(event) => setStateName(event.target.value)} required>
              <option value="">Select a state</option>
              {nigerianStates.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
            <FieldError message={errors.state} />
            <span className="meta">Where the building is. This list is not a coverage map.</span>
          </label>
          <label className="field">
            <span>City or area</span>
            <input value={city} onChange={(event) => setCity(event.target.value)} autoComplete="address-level2" />
            <FieldError message={errors.city} />
          </label>
          <label className="field">
            <span>Project type</span>
            <select value={projectType} onChange={(event) => setProjectType(event.target.value)}>
              <option value="">Select a residential type</option>
              {projectTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
            <FieldError message={errors.projectType} />
          </label>
          {projectType === "other" ? (
            <label className="field">
              <span>Describe the project</span>
              <input value={projectTypeDetail} onChange={(event) => setProjectTypeDetail(event.target.value)} />
              <FieldError message={errors.projectTypeDetail} />
            </label>
          ) : null}
          <fieldset className="grid gap-3 border-0 p-0">
            <legend className="font-semibold">Stage</legend>
            {projectStages.map((option) => (
              <label key={option.value} className="choice">
                <input
                  type="radio"
                  name="stage"
                  value={option.value}
                  checked={stage === option.value}
                  onChange={() => setStage(option.value)}
                />
                <span className="font-semibold">{option.label}</span>
                <span className="meta">{option.detail}</span>
              </label>
            ))}
            <FieldError message={errors.stage} />
          </fieldset>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="mt-6 grid gap-6">
          <p className="m-0 max-w-[62ch]">
            Missing documents can be requested later. Send what you have. {filePolicy.approval} Limit: {filePolicy.maxFiles} files, 8 MB each, 24 MB together.
          </p>
          {stage === "quote" || stage === "" ? (
            <>
              <FileUpload
                label="Contractor quote"
                description="The quote you were given."
                role="quote"
                files={visibleFiles("quote")}
                onAdd={addFiles}
                onRemove={(id) => setFiles((items) => items.filter((item) => item.id !== id))}
                onReplace={replaceFile}
              />
              <FileUpload
                label="Drawings you have"
                description="Optional at this step. Floor plans, sections, or the sheets that match the quote."
                role="drawings"
                files={visibleFiles("drawings")}
                onAdd={addFiles}
                onRemove={(id) => setFiles((items) => items.filter((item) => item.id !== id))}
                onReplace={replaceFile}
              />
              <FileUpload
                label="Itemised breakdown"
                description="Optional. A bill, schedule, or spreadsheet if you have one."
                role="breakdown"
                files={visibleFiles("breakdown")}
                onAdd={addFiles}
                onRemove={(id) => setFiles((items) => items.filter((item) => item.id !== id))}
                onReplace={replaceFile}
                error={errors.files}
              />
            </>
          ) : null}
          {stage === "drawings" ? (
            <>
              <label className="field">
                <span>Scope to price</span>
                <textarea value={scopeDescription} onChange={(event) => setScopeDescription(event.target.value)} />
                <FieldError message={errors.scopeDescription} />
              </label>
              <FileUpload
                label="Drawings"
                description="The sheets you want the cost plan to cover."
                role="drawings"
                files={visibleFiles("drawings")}
                onAdd={addFiles}
                onRemove={(id) => setFiles((items) => items.filter((item) => item.id !== id))}
                onReplace={replaceFile}
                error={errors.files}
              />
            </>
          ) : null}
          {stage === "underway" ? (
            <>
              <label className="field">
                <span>Current budget or contract sum</span>
                <input value={currentBudget} onChange={(event) => setCurrentBudget(event.target.value)} />
                <FieldError message={errors.currentBudget} />
              </label>
              <FileUpload
                label="Recent cost records"
                description="Invoices, payment records, or a cost export. An invoice by itself is not treated as a payment."
                role="cost-record"
                files={visibleFiles("cost-record")}
                onAdd={addFiles}
                onRemove={(id) => setFiles((items) => items.filter((item) => item.id !== id))}
                onReplace={replaceFile}
                error={errors.files}
              />
            </>
          ) : null}
          <label className="field">
            <span>Main concern</span>
            <textarea
              value={concern}
              onChange={(event) => setConcern(event.target.value)}
              placeholder="What do you need the review to settle?"
            />
            <FieldError message={errors.concern} />
          </label>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="mt-6 grid gap-5">
          <label className="field">
            <span>Name</span>
            <input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
            <FieldError message={errors.name} />
          </label>
          <label className="field">
            <span>Email</span>
            <input
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              inputMode="email"
            />
            <FieldError message={errors.email} />
          </label>
          <label className="field">
            <span>Phone or WhatsApp, optional</span>
            <input value={phone} onChange={(event) => setPhone(event.target.value)} autoComplete="tel" />
            <FieldError message={errors.phone} />
          </label>
          <div className="border-t border-[var(--border)] pt-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="m-0 text-xl">Summary</h3>
            </div>
            <SummaryRow label="Project" value={`${projectTypeLabel(projectType, projectTypeDetail)} · ${city}, ${stateName}`} onEdit={() => go(1)} />
            <SummaryRow label="Stage" value={projectStages.find((item) => item.value === stage)?.label ?? ""} onEdit={() => go(1)} />
            <SummaryRow label="Concern" value={concern} onEdit={() => go(2)} />
            <SummaryRow
              label="Files"
              value={files.map((file) => file.file.name).join(", ") || "None added"}
              onEdit={() => go(2)}
            />
          </div>
          <label className="choice">
            <input type="checkbox" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} />
            <span className="font-semibold">Document use</span>
            <span className="meta">
              Documents are used to prepare a proposal and, if you accept it, to carry out the review. They are stored privately for that request and are not published. They are not sent to an AI model from this website. Do not send a file you cannot share for that review.
            </span>
          </label>
          <p className="meta m-0">
            <Link href="/privacy" className="underline underline-offset-4">
              Read the privacy notice
            </Link>
          </p>
          <FieldError message={errors.documentUseAccepted} />
          <p className="sr-only" aria-hidden="true">
            <label>
              Company
              <input ref={companyRef} name="company" tabIndex={-1} autoComplete="off" defaultValue="" />
            </label>
          </p>
        </div>
      ) : null}

      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        {step > 1 ? (
          <button type="button" className="button button-secondary" onClick={() => go((step - 1) as 1 | 2)}>
            Back
          </button>
        ) : (
          <span />
        )}
        {step < 3 ? (
          <button type="button" className="button button-primary" onClick={continueStep}>
            Continue
          </button>
        ) : (
          <button type="submit" className="button button-primary" disabled={submitting || !canSave}>
            {submitting ? "Saving request" : "Submit request"}
          </button>
        )}
      </div>
    </form>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <span className="field-error" role="alert">
      {message}
    </span>
  );
}

function SummaryRow({
  label,
  value,
  onEdit,
}: {
  label: string;
  value: string;
  onEdit: () => void;
}) {
  return (
    <div className="file-row">
      <div>
        <p className="meta m-0">{label}</p>
        <p className="m-0">{value}</p>
      </div>
      <button type="button" className="button button-secondary" onClick={onEdit}>
        Edit
      </button>
    </div>
  );
}

function postIntake(body: FormData, onProgress: (progress: number) => void) {
  return new Promise<ApiResult>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/intake");
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100));
    };
    xhr.onload = () => {
      try {
        resolve(JSON.parse(xhr.responseText) as ApiResult);
      } catch {
        reject(new Error("The server response could not be read. Do not assume the request was saved."));
      }
    };
    xhr.onerror = () => {
      reject(new Error("The connection failed before the server confirmed a save. Your entries are still on this page."));
    };
    xhr.send(body);
  });
}
