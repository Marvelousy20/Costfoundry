import assert from "node:assert/strict";
import test from "node:test";
import { sniffDocument } from "./files.ts";
import { firstInvalidStep, validateIntake, type IntakeDraft } from "./intake.ts";

function draft(overrides: Partial<IntakeDraft> = {}): IntakeDraft {
  return {
    state: "Oyo",
    city: "Ibadan",
    projectType: "detached",
    projectTypeDetail: "",
    stage: "quote",
    concern: "I need to know whether drainage is in the quote.",
    scopeDescription: "",
    currentBudget: "",
    name: "Ada Okonkwo",
    email: "ada@example.com",
    phone: "",
    documentUseAccepted: true,
    files: [{ role: "quote", name: "quote.pdf", byteLength: 1200 }],
    ...overrides,
  };
}

test("a quote request can omit drawings", () => {
  assert.deepEqual(validateIntake(draft()), {});
});

test("a quote request without a quote is rejected", () => {
  const errors = validateIntake(draft({ files: [] }));
  assert.match(errors.files ?? "", /quote/i);
  assert.equal(firstInvalidStep(errors), 2);
});

test("drawings-only requires a scope note and a drawing", () => {
  const errors = validateIntake(
    draft({ stage: "drawings", files: [], scopeDescription: "" }),
  );
  assert.ok(errors.scopeDescription);
  assert.ok(errors.files);
});

test("an active build requires a budget note and a cost record", () => {
  const errors = validateIntake(draft({ stage: "underway", files: [], currentBudget: "" }));
  assert.ok(errors.currentBudget);
  assert.ok(errors.files);
});

test("contact errors keep the visitor on the last step", () => {
  const errors = validateIntake(draft({ email: "not-an-email", documentUseAccepted: false }));
  assert.equal(firstInvalidStep(errors), 3);
});

test("file signatures accept the allowlist and reject executables and renamed archives", () => {
  assert.equal(sniffDocument("quote.pdf", ascii("%PDF-1.7")).mediaType, "application/pdf");
  assert.equal(
    sniffDocument("photo.jpg", Uint8Array.of(0xff, 0xd8, 0xff, 0x00)).mediaType,
    "image/jpeg",
  );
  assert.throws(() => sniffDocument("run.exe", ascii("MZ")), /Executable/);
  assert.throws(() => sniffDocument("notes.docx", ascii("PK\u0003\u0004word/")), /PDF, JPEG, PNG, or XLSX/);
  assert.throws(
    () => sniffDocument("sheet.xlsx", ascii("PK\u0003\u0004word/document")),
    /XLSX/,
  );
  const xlsx = ascii("PK\u0003\u0004xl/workbook");
  assert.equal(sniffDocument("sheet.xlsx", xlsx).extension, ".xlsx");
});

function ascii(value: string) {
  return Uint8Array.from(value, (char) => char.charCodeAt(0));
}
