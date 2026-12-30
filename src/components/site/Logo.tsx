"use client";

import Link from "next/link";
import type { ReactNode } from "react";

interface LogoProps {
  /** "light" renders for dark backgrounds, "dark" for light backgrounds. */
  tone?: "light" | "dark";
  href?: string;
  className?: string;
}

export function LogoMark() {
  return (
    <svg
      viewBox="0 0 40 40"
      width="36"
      height="36"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="40" height="40" rx="12" fill="#D4FF3F" />
      <path
        d="M11.5 29V11h4.6l8 11.4V11h4.4v18h-4.5l-8.1-11.6V29h-4.4Z"
        fill="#070B14"
      />
      <circle cx="31" cy="9" r="4" fill="#2563EB" stroke="#D4FF3F" strokeWidth="2" />
    </svg>
  );
}

export default function Logo({ tone = "light", href = "/", className = "" }: LogoProps) {
  const content = (
    <>
      <LogoMark />
      <span className="brand-word">
        northline<span className="brand-dot">.</span>
      </span>
    </>
  );

  if (href === "#") {
    return (
      <span className={`brand brand-${tone} ${className}`.trim()} aria-label="Northline Studio">
        {content}
      </span>
    );
  }

  return (
    <Link href={href} className={`brand brand-${tone} ${className}`.trim()} aria-label="Northline Studio — home">
      {content}
    </Link>
  );
}

export function LogoSlot({ children }: { children: ReactNode }) {
  return <div className="brand-slot">{children}</div>;
}
