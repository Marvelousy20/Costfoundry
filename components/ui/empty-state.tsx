import type { ReactNode } from "react";

export function EmptyState({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="sheet relative p-6 md:p-8">
      <p className="eyebrow m-0">Nothing filed here</p>
      <h2 className="mt-3 text-3xl">{title}</h2>
      <div className="measure mt-4 text-[1.02rem]">{children}</div>
    </div>
  );
}
