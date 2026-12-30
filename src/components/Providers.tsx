"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Respects the visitor's OS-level "reduce motion" setting for all Motion animations. */
export default function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
