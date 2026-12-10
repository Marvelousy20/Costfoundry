import type { ReactNode } from "react";

export function ErrorState({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-[var(--danger)] bg-[var(--danger-surface)] p-5"
    >
      <p className="m-0 font-display text-xl font-semibold tracking-tight">{title}</p>
      <div className="mt-2 text-[0.98rem]">{children}</div>
    </div>
  );
}
