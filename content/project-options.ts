import type { ProjectStage } from "@/lib/domain/intake";

export const projectTypes = [
  { value: "detached", label: "Detached house" },
  { value: "duplex", label: "Duplex" },
  { value: "terrace", label: "Terrace or semi-detached" },
  { value: "apartment", label: "Apartment" },
  { value: "other", label: "Other residential" },
] as const;

export const projectStages: Array<{
  value: ProjectStage;
  label: string;
  detail: string;
}> = [
  {
    value: "quote",
    label: "I have a quote",
    detail: "A contractor has priced the work.",
  },
  {
    value: "drawings",
    label: "I have drawings only",
    detail: "This is a pre-tender cost plan, scoped separately from a quote review.",
  },
  {
    value: "underway",
    label: "Construction is underway",
    detail: "You want to reconcile payments and what it could cost to finish.",
  },
];

export function stageFromQuery(value: string | string[] | undefined): ProjectStage | "" {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === "quote" || raw === "drawings" || raw === "underway") return raw;
  return "";
}

export function projectTypeLabel(value: string, detail: string) {
  const match = projectTypes.find((type) => type.value === value);
  if (!match) return detail || value;
  if (value === "other") return detail;
  return match.label;
}
