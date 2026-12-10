import assert from "node:assert/strict";
import test from "node:test";
import { validateContact, type ContactDraft } from "./contact.ts";

function draft(overrides: Partial<ContactDraft> = {}): ContactDraft {
  return {
    name: "Ada Okonkwo",
    email: "ada@example.com",
    phone: "",
    category: "general",
    message: "I would like to know how a quote review starts.",
    ...overrides,
  };
}

test("a complete enquiry passes", () => {
  assert.deepEqual(validateContact(draft()), {});
});

test("a blank phone is allowed and a short message is not", () => {
  const errors = validateContact(draft({ phone: "", message: "Hello" }));
  assert.equal(errors.phone, undefined);
  assert.match(errors.message ?? "", /sentence/);
});

test("an unknown category is rejected", () => {
  const errors = validateContact(draft({ category: "billing" }));
  assert.match(errors.category ?? "", /category/);
});
