"use client";

import type { DocumentRole } from "@/lib/domain/files";
import { useId } from "react";

export type LocalFile = {
  id: string;
  file: File;
  role: DocumentRole;
  status: "ready" | "invalid" | "uploading" | "failed";
  message?: string;
  progress: number;
};

export function FileUpload({
  label,
  description,
  role,
  files,
  onAdd,
  onRemove,
  onReplace,
  error,
}: {
  label: string;
  description: string;
  role: DocumentRole;
  files: LocalFile[];
  onAdd: (role: DocumentRole, list: File[]) => void;
  onRemove: (id: string) => void;
  onReplace: (id: string, file: File) => void;
  error?: string;
}) {
  const inputId = useId();
  const errorId = `${inputId}-error`;

  return (
    <fieldset className="grid gap-3 border-0 p-0" aria-describedby={error ? errorId : undefined}>
      <legend className="font-semibold">{label}</legend>
      <p className="meta m-0">{description}</p>
      <label className="file-drop" htmlFor={inputId}>
        <span className="font-semibold">Add file</span>
        <span className="meta">PDF, JPEG, PNG, or XLSX. Up to 8 MB each.</span>
        <input
          id={inputId}
          className="sr-only"
          type="file"
          multiple
          accept=".pdf,.jpg,.jpeg,.png,.xlsx,application/pdf,image/jpeg,image/png,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          onChange={(event) => {
            const list = Array.from(event.target.files ?? []);
            if (list.length) onAdd(role, list);
            event.target.value = "";
          }}
        />
      </label>
      {files.map((item) => (
        <div key={item.id} className="file-row">
          <div>
            <p className="m-0 font-medium">{item.file.name}</p>
            <p className="meta m-0 mt-1">
              {formatBytes(item.file.size)} · {item.status === "ready" ? "Ready" : item.message}
            </p>
            {item.status === "uploading" ? (
              <div className="progress" aria-hidden="true">
                <span style={{ width: `${item.progress}%` }} />
              </div>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-2">
            <label className="button button-secondary">
              {item.status === "invalid" || item.status === "failed" ? "Retry" : "Replace"}
              <input
                className="sr-only"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.xlsx"
                onChange={(event) => {
                  const next = event.target.files?.[0];
                  if (next) onReplace(item.id, next);
                  event.target.value = "";
                }}
              />
            </label>
            <button type="button" className="button button-quiet" onClick={() => onRemove(item.id)}>
              Remove
            </button>
          </div>
        </div>
      ))}
      {error ? (
        <p id={errorId} className="field-error m-0">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

function formatBytes(size: number) {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${Math.ceil(size / 1024)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}
