import { cx } from "@/lib/cx";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "inverse" | "quiet";

type Common = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
  withArrow?: boolean;
};

type ButtonProps = Common &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type LinkProps = Common & {
  href: string;
};

function buttonClass(variant: Variant | undefined, className?: string) {
  return cx("button", `button-${variant ?? "primary"}`, className);
}

function Content({
  children,
  withArrow,
}: {
  children: ReactNode;
  withArrow?: boolean;
}) {
  return (
    <>
      {children}
      {withArrow ? <ArrowRight aria-hidden="true" size={16} /> : null}
    </>
  );
}

function isLink(props: ButtonProps | LinkProps): props is LinkProps {
  return typeof props.href === "string";
}

export function Button(props: ButtonProps | LinkProps) {
  if (isLink(props)) {
    return (
      <Link href={props.href} className={buttonClass(props.variant, props.className)}>
        <Content withArrow={props.withArrow}>{props.children}</Content>
      </Link>
    );
  }

  const { variant, className, children, withArrow, type = "button", ...rest } = props;
  return (
    <button type={type} className={buttonClass(variant, className)} {...rest}>
      <Content withArrow={withArrow}>{children}</Content>
    </button>
  );
}
