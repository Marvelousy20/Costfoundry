import type { ReactNode } from "react";

export function DocumentRow({
  title,
  meta,
  action,
}: {
  title: string;
  meta?: string;
  action?: ReactNode;
}) {
  return (
    <div className="file-row">
      <div>
        <p className="m-0 font-medium">{title}</p>
        {meta ? <p className="meta m-0 mt-1">{meta}</p> : null}
      </div>
      {action}
    </div>
  );
}
