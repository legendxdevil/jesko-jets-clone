"use client";

/**
 * Exposes the global Lenis instance created by ReactLenis provider.
 * Use this for programmatic scrollTo calls.
 */
export function useScrollTo() {
  const scrollTo = (target: string | number) => {
    const el = typeof target === "string" ? document.querySelector(target) : null;
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };
  return scrollTo;
}
