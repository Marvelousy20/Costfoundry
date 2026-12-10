import { cx } from "@/lib/cx";
import type { ReactNode } from "react";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cx("container", className)}>{children}</div>;
}
