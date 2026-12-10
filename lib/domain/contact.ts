export const enquiryCategories = [
  { value: "general", label: "General enquiry" },
  { value: "quote-review", label: "Construction quote review" },
  { value: "budget-tracking", label: "Budget tracking" },
  { value: "support", label: "Technical support" },
  { value: "partnerships", label: "Partnerships" },
  { value: "other", label: "Other" },
] as const;

export type EnquiryCategory = (typeof enquiryCategories)[number]["value"];

const categories = new Set<string>(enquiryCategories.map((item) => item.value));

export function isEnquiryCategory(value: string): value is EnquiryCategory {
  return categories.has(value);
}

export function enquiryCategoryLabel(value: string) {
  return enquiryCategories.find((item) => item.value === value)?.label ?? value;
}

export type ContactDraft = {
  name: string;
  email: string;
  phone: string;
  category: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactDraft, string>>;

export function validateContact(draft: ContactDraft): ContactErrors {
  const errors: ContactErrors = {};
  const name = draft.name.trim();
  const email = draft.email.trim();
  const phone = draft.phone.trim();
  const message = draft.message.trim();

  if (name.length < 2 || name.length > 120) errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    errors.email = "Enter an email address we can reply to.";
  }
  if (phone && !/^[0-9+() .-]{7,20}$/.test(phone)) {
    errors.phone = "Enter a phone number, or leave it blank.";
  }
  if (!isEnquiryCategory(draft.category)) errors.category = "Choose an enquiry category.";
  if (message.length < 20) errors.message = "Write a message of at least a sentence.";
  if (message.length > 4000) errors.message = "Shorten the message to 4,000 characters or fewer.";
  return errors;
}
