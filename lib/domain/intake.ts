import { filePolicy, type DocumentRole } from "./files";

export type ProjectStage = "quote" | "drawings" | "underway";

export type IntakeFile = {
  role: DocumentRole;
  name: string;
  byteLength: number;
};

export type IntakeDraft = {
  state: string;
  city: string;
  projectType: string;
  projectTypeDetail: string;
  stage: ProjectStage | "";
  concern: string;
  scopeDescription: string;
  currentBudget: string;
  name: string;
  email: string;
  phone: string;
  documentUseAccepted: boolean;
  files: IntakeFile[];
};

export type FieldErrors = Partial<Record<keyof IntakeDraft | "files" | "form", string>>;

const stages = new Set<ProjectStage>(["quote", "drawings", "underway"]);

export function validateIntake(draft: IntakeDraft): FieldErrors {
  const errors: FieldErrors = {};
  const state = draft.state.trim();
  const city = draft.city.trim();
  const name = draft.name.trim();
  const email = draft.email.trim();
  const phone = draft.phone.trim();
  const concern = draft.concern.trim();

  if (state.length < 2) errors.state = "Enter the state where the project is.";
  if (city.length < 2) errors.city = "Enter the city or area.";
  if (!draft.projectType) errors.projectType = "Choose the project type.";
  if (draft.projectType === "other" && draft.projectTypeDetail.trim().length < 2) {
    errors.projectTypeDetail = "Describe the residential project.";
  }
  if (!stages.has(draft.stage as ProjectStage)) {
    errors.stage = "Choose the stage of the project.";
  }
  if (concern.length < 8) {
    errors.concern = "Say what you want the review to settle, in a sentence or two.";
  }
  if (name.length < 2) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
    errors.email = "Enter an email address we can reply to.";
  }
  if (phone && !/^[0-9+() .-]{7,20}$/.test(phone)) {
    errors.phone = "Enter a phone or WhatsApp number, or leave it blank.";
  }
  if (!draft.documentUseAccepted) {
    errors.documentUseAccepted = "Confirm you have read how documents are used before sending.";
  }

  if (draft.stage === "quote" && !draft.files.some((file) => file.role === "quote")) {
    errors.files = "Add the contractor quote. Drawings can follow if you do not have them yet.";
  }
  if (draft.stage === "drawings") {
    if (draft.scopeDescription.trim().length < 8) {
      errors.scopeDescription = "Describe the scope you want priced.";
    }
    if (!draft.files.some((file) => file.role === "drawings")) {
      errors.files = "Add the drawings you have. Missing sheets can be requested later.";
    }
  }
  if (draft.stage === "underway") {
    if (draft.currentBudget.trim().length < 2) {
      errors.currentBudget = "Enter the current budget or contract sum you are working from.";
    }
    if (!draft.files.some((file) => file.role === "cost-record")) {
      errors.files = "Add a recent invoice, payment record, or cost export.";
    }
  }

  if (draft.files.length > filePolicy.maxFiles) {
    errors.files = `Send no more than ${filePolicy.maxFiles} files in one request.`;
  }
  const total = draft.files.reduce((sum, file) => sum + file.byteLength, 0);
  if (total > filePolicy.maxTotalBytes) {
    errors.files = "These files together are larger than 24 MB.";
  }

  return errors;
}

export function firstInvalidStep(errors: FieldErrors): 1 | 2 | 3 {
  if (errors.state || errors.city || errors.projectType || errors.projectTypeDetail || errors.stage) {
    return 1;
  }
  if (errors.concern || errors.scopeDescription || errors.currentBudget || errors.files) return 2;
  return 3;
}
