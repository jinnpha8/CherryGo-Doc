"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, MessageCircleMore, X } from "lucide-react";
import { activeContacts, siteConfig } from "@/config/site";
import { ContactIcon, contactTone } from "./ContactIcon";

/**
 * Mobile: fixed bottom bar with "ส่งงานประเมินราคา" + "ติดต่อ" (opens a bottom sheet).
 * Desktop: floating "ติดต่อ" pill with a popover.
 */
export function FloatingContact() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <>
      {open && <div className="anim-fade fixed inset-0 z-40 bg-ink/20 sm:hidden" aria-hidden />}
      <div ref={ref}>
        {open && (
          <div
            id="contact-menu"
            role="dialog"
            aria-label="ช่องทางติดต่อ"
            className="anim-sheet fixed inset-x-0 bottom-0 z-50 rounded-t-3xl border-t border-line bg-paper p-4 pb-[calc(5.5rem+env(safe-area-inset-bottom))] shadow-2xl sm:inset-x-auto sm:bottom-24 sm:right-6 sm:w-72 sm:rounded-[var(--radius-card)] sm:border sm:p-3 sm:pb-3"
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-line sm:hidden" aria-hidden />
            <p className="px-1 pb-2 font-medium">ทักมาคุยได้เลย</p>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-1 sm:gap-1">
              {activeContacts.map((c) => (
                <li key={c.id}>
                  <a
                    href={c.url}
                    target={c.id === "email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="flex min-h-14 items-center gap-3 rounded-2xl bg-cream px-3 py-2 sm:bg-transparent sm:hover:bg-cream"
                  >
                    <span className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full ${contactTone[c.id]}`}>
                      <ContactIcon id={c.id} className="size-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium">{c.label}</span>
                      <span className="block truncate text-xs text-muted">{c.handle}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-1 sm:gap-1">
              <Link href="/payment" className="flex min-h-12 items-center justify-center rounded-2xl bg-band-yellow px-3 text-sm font-semibold">
                ช่องทางชำระเงิน
              </Link>
            </div>
          </div>
        )}

        {/* Mobile bottom bar */}
        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-paper/95 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur sm:hidden">
          <div className="flex gap-2">
            <a
              href={siteConfig.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="anim-ring flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-cherry text-[1.0625rem] font-bold text-white"
            >
              <MessageCircle className="size-5" aria-hidden />
              ทักไลน์ประเมินราคา
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="contact-menu"
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-5 font-medium text-white"
            >
              {open ? <X className="size-5" aria-hidden /> : <MessageCircleMore className="size-5" aria-hidden />}
              {open ? "ปิด" : "อื่น ๆ"}
            </button>
          </div>
        </div>

        {/* Desktop floating button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="contact-menu"
          aria-label={open ? "ปิดช่องทางติดต่อ" : "เปิดช่องทางติดต่อ"}
          className="fixed bottom-6 right-6 z-50 hidden h-14 items-center gap-2 rounded-full bg-ink px-5 text-white shadow-lg shadow-ink/20 transition-transform hover:scale-[1.03] sm:inline-flex"
        >
          {open ? <X className="size-5" aria-hidden /> : <MessageCircleMore className="size-5" aria-hidden />}
          <span className="text-sm font-medium">{open ? "ปิด" : "ติดต่อ"}</span>
        </button>
      </div>
    </>
  );
}
