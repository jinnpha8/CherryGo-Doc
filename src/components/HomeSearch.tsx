"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, MessageCircle, Search, X } from "lucide-react";
import { popularSearches } from "@/config/content";
import { formatPrice } from "@/config/pricing";
import { siteConfig } from "@/config/site";
import { searchServices } from "@/lib/search";
import { tones } from "@/lib/tones";

const SHOW = 6;

/** Home-page search: live results with starting price and a "ask for a quote" button. */
export function HomeSearch() {
  const [q, setQ] = useState("");
  const hits = useMemo(() => searchServices(q), [q]);
  const query = q.trim();

  return (
    <div className="rounded-[2rem] bg-paper p-4 ring-2 ring-ink/80 sm:p-6">
      <form role="search" onSubmit={(e) => e.preventDefault()} className="relative">
        <label htmlFor="home-search" className="mb-2 block text-lg font-bold">
          ค้นหาบริการ
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden />
          <input
            id="home-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="วันนี้มีงานอะไรให้เราช่วย?"
            autoComplete="off"
            aria-controls="home-search-results"
            className="h-14 w-full rounded-full border-2 border-line bg-cream pl-12 pr-12 outline-none focus:border-cherry"
          />
          {q && (
            <button
              type="button"
              onClick={() => setQ("")}
              aria-label="ล้างคำค้นหา"
              className="absolute right-3 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full hover:bg-paper"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
      </form>

      <div className="mt-3 flex flex-wrap gap-2" aria-label="คำค้นยอดนิยม">
        {popularSearches.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setQ(s)}
            aria-pressed={q === s}
            className={`min-h-10 rounded-full px-3.5 text-sm ring-1 transition-colors ${
              q === s ? "bg-ink text-white ring-ink" : "bg-cream text-ink/80 ring-line hover:text-ink"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div id="home-search-results" aria-live="polite">
        {query && hits.length > 0 && (
          <>
            <ul className="mt-5 divide-y divide-line overflow-hidden rounded-2xl ring-1 ring-line">
              {hits.slice(0, SHOW).map((h) => (
                <li key={h.label} className="flex flex-wrap items-center gap-x-4 gap-y-2 bg-cream/60 px-4 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{h.label}</p>
                    <Link href={`/services/${h.category.id}`} className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-sm ${tones[h.category.tone].chip}`}>
                      {h.category.name}
                    </Link>
                  </div>
                  <p className="text-right text-sm text-muted">
                    {h.price === null ? (
                      "ประเมินราคา"
                    ) : (
                      <>
                        เริ่มต้น <strong className="text-base text-ink">{formatPrice(h.price)}</strong>
                      </>
                    )}
                  </p>
                  <a
                    href={siteConfig.lineUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-cherry-dark px-4 text-sm font-semibold text-white"
                  >
                    <MessageCircle className="size-4" aria-hidden />
                    สอบถามราคา
                  </a>
                </li>
              ))}
            </ul>
            <Link
              href={`/services?q=${encodeURIComponent(query)}`}
              className="mt-3 inline-flex min-h-11 items-center gap-1 font-semibold text-cherry-dark"
            >
              ดูผลการค้นหาทั้งหมด <ArrowRight className="size-4" aria-hidden />
            </Link>
          </>
        )}

        {query && hits.length === 0 && (
          <div className="mt-5 rounded-2xl bg-band-yellow p-5">
            <p className="font-semibold">ไม่เจอบริการที่ค้นหา แต่อาจช่วยได้นะคะ</p>
            <p className="mt-1 text-ink/80">ไม่ต้องเลือกหมวดหมู่ เล่ารายละเอียดงานมาได้เลย</p>
            <a
              href={siteConfig.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-cherry-dark px-5 font-semibold text-white"
            >
              <MessageCircle className="size-4" aria-hidden />
              สอบถามงานอื่น ๆ
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
