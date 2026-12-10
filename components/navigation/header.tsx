"use client";

import { Dialog } from "@/components/ui/dialog";
import { navigation, primaryAction } from "@/content/navigation";
import { site } from "@/config/site";
import { cx } from "@/lib/cx";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cx("site-header", scrolled && "is-scrolled")}>
      <div className="container flex min-h-[72px] items-center justify-between gap-4">
        <Link href="/" className="wordmark" aria-label={`${site.name} home`}>
          <Mark />
          {site.name}
        </Link>
        <nav aria-label="Primary" className="hidden max-w-[68%] flex-wrap items-center justify-end gap-x-5 gap-y-2 lg:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="text-[0.95rem] no-underline">
              {item.label}
            </Link>
          ))}
          <Link href={primaryAction.href} className="button button-primary">
            {primaryAction.label}
          </Link>
        </nav>
        <button
          type="button"
          className="button button-secondary nav-toggle"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          Menu
        </button>
      </div>
      <Dialog open={open} title="Menu" onClose={() => setOpen(false)}>
        <nav aria-label="Mobile" className="grid gap-2">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-t border-[var(--border)] py-3 font-display text-3xl tracking-tight no-underline"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={primaryAction.href}
            className="button button-primary mt-4"
            onClick={() => setOpen(false)}
          >
            {primaryAction.label}
          </Link>
        </nav>
      </Dialog>
      <noscript>
        <nav aria-label="Mobile" className="container grid gap-2 pb-4 lg:hidden">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <Link href={primaryAction.href}>{primaryAction.label}</Link>
        </nav>
      </noscript>
    </header>
  );
}

function Mark() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
      <rect x="1" y="4" width="12" height="16" fill="none" stroke="#163D32" strokeWidth="1.4" />
      <rect x="8" y="1" width="13" height="10" fill="none" stroke="#A66B43" strokeWidth="1.4" />
    </svg>
  );
}
