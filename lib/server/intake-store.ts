import { createHash, randomBytes } from "node:crypto";
import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import type { DocumentRole } from "../domain/files";
import type { ProjectStage } from "../domain/intake";

export type StoredFile = {
  id: string;
  role: DocumentRole;
  originalName: string;
  mediaType: string;
  byteLength: number;
};

export type StoredRequest = {
  reference: string;
  idempotencyKey: string;
  payloadHash: string;
  createdAt: string;
  contact: { name: string; email: string; phone: string };
  project: {
    state: string;
    city: string;
    projectType: string;
    projectTypeDetail: string;
    stage: ProjectStage;
    concern: string;
    scopeDescription: string;
    currentBudget: string;
  };
  files: StoredFile[];
};

type IntakeDatabase = {
  requests: StoredRequest[];
};

export type NewIntakeFile = {
  role: DocumentRole;
  originalName: string;
  mediaType: string;
  bytes: Uint8Array;
};

export type NewIntake = Omit<StoredRequest, "reference" | "createdAt" | "files" | "payloadHash"> & {
  files: NewIntakeFile[];
};

const ROOT = path.join(process.cwd(), ".data", "intake");
const DB_PATH = path.join(ROOT, "requests.json");
const FILE_ROOT = path.join(ROOT, "files");

let queue: Promise<unknown> = Promise.resolve();

export function intakePersistenceMode(): "file" | "unavailable" {
  const selected = process.env.INTAKE_STORE ?? (process.env.NODE_ENV === "production" ? "" : "file");
  if (selected !== "file") return "unavailable";
  if (process.env.NODE_ENV === "production" && process.env.INTAKE_STORE_PRODUCTION_APPROVED !== "true") {
    return "unavailable";
  }
  return "file";
}

export async function saveIntake(input: NewIntake, payloadHash: string) {
  if (intakePersistenceMode() !== "file") {
    throw new Error("Intake storage is not configured");
  }
  return withLock(async () => {
    const db = await readDb();
    const existing = db.requests.find((request) => request.idempotencyKey === input.idempotencyKey);
    if (existing) {
      if (existing.payloadHash !== payloadHash) {
        const error = new Error("Idempotency key was already used");
        error.name = "IdempotencyConflict";
        throw error;
      }
      return { reference: existing.reference, duplicate: true };
    }

    const reference = nextReference(db.requests);
    const createdAt = new Date().toISOString();
    const storedFiles: StoredFile[] = [];
    const written: string[] = [];

    try {
      await mkdir(FILE_ROOT, { recursive: true });
      for (const file of input.files) {
        const id = randomBytes(16).toString("hex");
        const absolute = path.join(FILE_ROOT, id);
        await writeFile(absolute, file.bytes);
        written.push(absolute);
        storedFiles.push({
          id,
          role: file.role,
          originalName: file.originalName,
          mediaType: file.mediaType,
          byteLength: file.bytes.byteLength,
        });
      }

      db.requests.push({
        reference,
        idempotencyKey: input.idempotencyKey,
        payloadHash,
        createdAt,
        contact: input.contact,
        project: input.project,
        files: storedFiles,
      });
      await writeDb(db);
      return { reference, duplicate: false };
    } catch (error) {
      await Promise.all(written.map((file) => rm(file, { force: true })));
      throw error;
    }
  });
}

export async function findConfirmation(reference: string) {
  if (intakePersistenceMode() !== "file") return null;
  const db = await readDb();
  const request = db.requests.find((item) => item.reference === reference);
  if (!request) return null;
  return { reference: request.reference, createdAt: request.createdAt };
}

export async function listRequests() {
  if (intakePersistenceMode() !== "file") return [];
  const db = await readDb();
  return db.requests
    .slice()
    .reverse()
    .map((request) => ({
      reference: request.reference,
      createdAt: request.createdAt,
      name: request.contact.name,
      email: request.contact.email,
      stage: request.project.stage,
      location: `${request.project.city}, ${request.project.state}`,
      fileCount: request.files.length,
      concern: request.project.concern,
    }));
}

export async function getRequest(reference: string) {
  if (intakePersistenceMode() !== "file") return null;
  const db = await readDb();
  return db.requests.find((request) => request.reference === reference) ?? null;
}

export async function readStoredFile(fileId: string) {
  if (!/^[a-f0-9]{32}$/.test(fileId)) return null;
  const db = await readDb();
  const match = db.requests.flatMap((request) => request.files).find((file) => file.id === fileId);
  if (!match) return null;
  const absolute = path.resolve(FILE_ROOT, fileId);
  if (!absolute.startsWith(path.resolve(FILE_ROOT) + path.sep)) return null;
  const bytes = await readFile(absolute);
  return { ...match, bytes };
}

export function hashIntakePayload(input: NewIntake) {
  const hash = createHash("sha256");
  hash.update(
    JSON.stringify({
      contact: input.contact,
      project: input.project,
      idempotencyKey: input.idempotencyKey,
      files: input.files.map((file) => ({
        role: file.role,
        originalName: file.originalName,
        mediaType: file.mediaType,
        sha256: createHash("sha256").update(file.bytes).digest("hex"),
      })),
    }),
  );
  return hash.digest("hex");
}

async function readDb(): Promise<IntakeDatabase> {
  try {
    const raw = await readFile(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as IntakeDatabase;
    if (!Array.isArray(parsed.requests)) return { requests: [] };
    return parsed;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return { requests: [] };
    throw error;
  }
}

async function writeDb(db: IntakeDatabase) {
  await mkdir(ROOT, { recursive: true });
  const temporary = `${DB_PATH}.${process.pid}.tmp`;
  await writeFile(temporary, JSON.stringify(db));
  await rename(temporary, DB_PATH);
}

function nextReference(existing: StoredRequest[]) {
  const taken = new Set(existing.map((request) => request.reference));
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const bytes = randomBytes(8);
    let body = "";
    for (const byte of bytes) body += alphabet[byte % alphabet.length];
    const reference = `CR-${body}`;
    if (!taken.has(reference)) return reference;
  }
  throw new Error("Could not allocate a request reference");
}

function withLock<T>(task: () => Promise<T>) {
  const run = queue.then(task, task);
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}
