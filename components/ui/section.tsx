import { cx } from "@/lib/cx";
import type { ReactNode } from "react";
import { Container } from "./container";

export function Section({
  id,
  index,
  kicker,
  title,
  children,
  tone = "limestone",
  className,
}: {
  id?: string;
  index?: string;
  kicker?: string;
  title?: string;
  children: ReactNode;
  tone?: "limestone" | "white" | "forest" | "ink";
  className?: string;
}) {
  return (
    <section id={id} className={cx("section", `tone-${tone}`, className)}>
      <Container>
        {index || kicker || title ? (
          <div className="mb-10 grid gap-4 md:grid-cols-12">
            <p className="eyebrow md:col-span-3">
              {index ? <span>{index}</span> : null}
              {index && kicker ? <span> / </span> : null}
              {kicker}
            </p>
            {title ? <h2 className="section-title md:col-span-9">{title}</h2> : null}
          </div>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
