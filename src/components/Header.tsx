"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/config/site";
import { Logo } from "./Logo";

/** Floating white pill header that sits over the coloured section bands. Total height: 4.5rem. */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 h-[4.5rem] px-3 pt-3 sm:px-4">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-full bg-paper pl-4 pr-2 shadow-[0_4px_20px_-6px_rgb(45_40_51/0.18)]">
        <Link href="/" className="flex items-center gap-2 font-bold" aria-label={`${siteConfig.name} หน้าแรก`}>
          <Logo className="size-8" />
          <span className="text-lg">{siteConfig.name}</span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="เมนูหลัก">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`rounded-full px-3 py-1.5 font-medium transition-colors ${
                isActive(l.href) ? "bg-band-pink text-cherry-dark" : "text-ink/70 hover:text-ink"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={siteConfig.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 items-center gap-1.5 rounded-full bg-cherry px-5 font-bold text-white shadow-[0_3px_0_0_var(--color-cherry-dark)] sm:inline-flex"
          >
            ทักไลน์ <ArrowRight className="size-4" strokeWidth={2.5} aria-hidden />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-full bg-cream lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="anim-drop mx-auto mt-2 max-w-6xl rounded-3xl bg-paper p-3 shadow-[0_12px_30px_-10px_rgb(45_40_51/0.25)] lg:hidden"
          aria-label="เมนูหลัก"
        >
          <ul className="grid grid-cols-2 gap-1.5">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={`flex min-h-12 items-center rounded-2xl px-4 font-medium ${
                    isActive(l.href) ? "bg-band-pink text-cherry-dark" : "bg-cream"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
