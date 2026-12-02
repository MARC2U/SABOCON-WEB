"use client";

import { useEffect } from "react";

export function TextMotion() {
  useEffect(() => {
    const preference = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)",
    );

    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !preference.matches) return;
      const heading = event.currentTarget as HTMLElement;
      const { left, top, width, height } = heading.getBoundingClientRect();
      if (!width || !height) return;

      const x = Math.min(1, Math.max(0, (event.clientX - left) / width));
      const y = Math.min(1, Math.max(0, (event.clientY - top) / height));
      heading.style.setProperty("--text-pointer-x", `${x * 100}%`);
      heading.style.setProperty("--text-pointer-y", `${y * 100}%`);
      heading.style.setProperty("--text-shift-x", `${(x - .5) * 9}px`);
      heading.style.setProperty("--text-shift-y", `${(y - .5) * 6}px`);
      heading.dataset.textMotionActive = "";
    }

    function reset(heading: HTMLElement) {
      delete heading.dataset.textMotionActive;
      for (const property of ["--text-pointer-x", "--text-pointer-y", "--text-shift-x", "--text-shift-y"]) {
        heading.style.removeProperty(property);
      }
    }

    function leave(event: PointerEvent) {
      reset(event.currentTarget as HTMLElement);
    }

    const headings = [...document.querySelectorAll<HTMLElement>("[data-text-motion]")];
    const resetAll = () => headings.forEach(reset);

    for (const heading of headings) {
      heading.addEventListener("pointermove", move, { passive: true });
      heading.addEventListener("pointerleave", leave);
      heading.addEventListener("pointercancel", leave);
    }
    preference.addEventListener("change", resetAll);

    return () => {
      for (const heading of headings) {
        heading.removeEventListener("pointermove", move);
        heading.removeEventListener("pointerleave", leave);
        heading.removeEventListener("pointercancel", leave);
      }
      preference.removeEventListener("change", resetAll);
      resetAll();
    };
  }, []);

  return null;
}
