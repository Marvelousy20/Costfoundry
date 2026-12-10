import { createHash, randomBytes } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import type { EnquiryCategory } from "../domain/contact";
import { intakePersistenceMode } from "./intake-store";

export type StoredEnquiry = {
  reference: string;
  idempotencyKey: string;
  payloadHash: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  category: EnquiryCategory;
  message: string;
};

type EnquiryDatabase = {
  enquiries: StoredEnquiry[];
};

export type NewEnquiry = Omit<StoredEnquiry, "reference" | "createdAt" | "payloadHash">;

const ROOT = path.join(process.cwd(), ".data", "contact");
const DB_PATH = path.join(ROOT, "enquiries.json");

let queue: Promise<unknown> = Promise.resolve();

export function contactPersistenceMode() {
  return intakePersistenceMode();
}

export async function saveEnquiry(input: NewEnquiry, payloadHash: string) {
  if (contactPersistenceMode() !== "file") {
    throw new Error("Contact storage is not configured");
  }
  return withLock(async () => {
    const db = await readDb();
    const existing = db.enquiries.find((item) => item.idempotencyKey === input.idempotencyKey);
    if (existing) {
      if (existing.payloadHash !== payloadHash) {
        const error = new Error("Idempotency key was already used");
        error.name = "IdempotencyConflict";
        throw error;
      }
      return { reference: existing.reference, duplicate: true };
    }

    const reference = nextReference(db.enquiries);
    const createdAt = new Date().toISOString();
    db.enquiries.push({ ...input, reference, createdAt, payloadHash });
    await writeDb(db);
    return { reference, duplicate: false };
  });
}

export async function listEnquiries() {
  if (contactPersistenceMode() !== "file") return [];
  const db = await readDb();
  return db.enquiries.slice().reverse();
}

export function hashEnquiryPayload(input: NewEnquiry) {
  return createHash("sha256")
    .update(
      JSON.stringify({
        idempotencyKey: input.idempotencyKey,
        name: input.name,
        email: input.email,
        phone: input.phone,
        category: input.category,
        message: input.message,
      }),
    )
    .digest("hex");
}

async function readDb(): Promise<EnquiryDatabase> {
  try {
    const raw = await readFile(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as EnquiryDatabase;
    if (!Array.isArray(parsed.enquiries)) return { enquiries: [] };
    return parsed;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return { enquiries: [] };
    throw error;
  }
}

async function writeDb(db: EnquiryDatabase) {
  await mkdir(ROOT, { recursive: true });
  const temporary = `${DB_PATH}.${process.pid}.tmp`;
  await writeFile(temporary, JSON.stringify(db));
  await rename(temporary, DB_PATH);
}

function nextReference(existing: StoredEnquiry[]) {
  const taken = new Set(existing.map((item) => item.reference));
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const bytes = randomBytes(8);
    let body = "";
    for (const byte of bytes) body += alphabet[byte % alphabet.length];
    const reference = `EN-${body}`;
    if (!taken.has(reference)) return reference;
  }
  throw new Error("Could not allocate an enquiry reference");
}

function withLock<T>(task: () => Promise<T>) {
  const run = queue.then(task, task);
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}
