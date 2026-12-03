"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Watches every element with [data-reveal] and sets [data-shown] once it scrolls into view.
 * The fade-up itself is pure CSS (globals.css). Re-scans on route change and when new
 * [data-reveal] elements appear (e.g. search results).
 */
export function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-shown", "");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    const scan = () => document.querySelectorAll("[data-reveal]:not([data-shown])").forEach((el) => io.observe(el));
    scan();

    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
