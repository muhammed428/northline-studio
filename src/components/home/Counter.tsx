"use client";

import { useEffect, useRef, useState } from "react";

interface CounterProps {
  value: number;
  suffix?: string;
  decimals?: number;
}

function formatValue(value: number, decimals: number): string {
  return decimals > 0
    ? value.toFixed(decimals)
    : Math.round(value).toLocaleString("en-IN");
}

/**
 * Accessible animated counter. Renders the final figure on the server and for
 * reduced-motion users, then counts up once when scrolled into view.
 */
export default function Counter({ value, suffix = "", decimals = 0 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  const [display, setDisplay] = useState(() => formatValue(value, decimals));

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const run = () => {
      if (started.current) return;
      started.current = true;
      const duration = 1700;
      const startTime = performance.now();

      const tick = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 4);
        setDisplay(formatValue(value * eased, decimals));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, decimals]);

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {display}
        {suffix && <span className="stat-suffix">{suffix}</span>}
      </span>
      <span className="visually-hidden">
        {formatValue(value, decimals)}
        {suffix}
      </span>
    </>
  );
}
