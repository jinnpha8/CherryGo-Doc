"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { serviceCategories } from "@/config/services";
import { ServiceCard } from "./ServiceCard";
import { ServiceDetails } from "./ServiceDetails";

const normalize = (s: string) => s.toLowerCase().replace(/\s+/g, "");

export function ServiceExplorer() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const active = serviceCategories.find(({ id }) => id === params.get("cat"))?.id ?? "all";

  useEffect(() => {
    setQuery(new URLSearchParams(window.location.search).get("q") ?? "");
  }, [params]);

  const results = useMemo(() => {
    const q = normalize(query);
    return serviceCategories
      .filter((c) => active === "all" || c.id === active)
      .map((c) => {
        if (!q) return { category: c, items: c.items };
        const categoryMatch = normalize(`${c.name} ${c.summary} ${c.keywords.join(" ")}`).includes(q);
        const items = c.items.filter((i) => normalize(i).includes(q));
        return { category: c, items: categoryMatch && items.length === 0 ? c.items : items, match: categoryMatch || items.length > 0 };
      })
      .filter((r) => !q || ("match" in r && r.match));
  }, [query, active]);

  const updateUrl = (q: string, cat: string) => {
    setQuery(q);
    const sp = new URLSearchParams();
    if (q) sp.set("q", q);
    if (cat !== "all") sp.set("cat", cat);
    window.history.replaceState(null, "", `/services${sp.size ? `?${sp}` : ""}`);
  };

  return (
    <>
      <div className="sticky top-[4.5rem] z-30 -mx-4 border-b border-line/70 bg-cream/90 px-4 py-3 backdrop-blur">
        <div className="relative">
          <label htmlFor="service-search" className="sr-only">
            ค้นหาบริการ
          </label>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden />
          <input
            id="service-search"
            type="search"
            value={query}
            onChange={(e) => updateUrl(e.target.value, active)}
            placeholder="ค้นหา เช่น สารบัญ, Pivot"
            className="h-12 w-full rounded-full border border-line bg-paper pl-12 pr-12 outline-none focus:border-cherry"
          />
          {query && (
            <button
              type="button"
              onClick={() => updateUrl("", active)}
              className="absolute right-3 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full hover:bg-cream"
              aria-label="ล้างคำค้นหา"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]" role="group" aria-label="กรองตามหมวด">
          {[{ id: "all", name: "ทั้งหมด" }, ...serviceCategories].map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={active === c.id}
              onClick={() => updateUrl(query, c.id)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm ring-1 transition-colors ${
                active === c.id ? "bg-ink text-white ring-ink" : "bg-paper text-muted ring-line hover:text-ink"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {query ? `พบ ${results.length} หมวดที่ตรงกับ “${query}”` : `${results.length} หมวดบริการ`}
      </p>

      {results.length > 0 ? (
        active !== "all" ? (
          <ServiceDetails category={results[0].category} items={results[0].items} />
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map(({ category, items }) => (
              <ServiceCard key={category.id} category={category} items={items} query={query} />
            ))}
          </div>
        )
      ) : (
        <div className="mt-6 rounded-[var(--radius-card)] bg-paper p-8 text-center ring-1 ring-line">
          <p className="font-medium">ไม่เจอบริการที่ค้นหา</p>
          <p className="mt-1 text-sm text-muted">งานที่ไม่อยู่ในรายการส่งรายละเอียดมาถามเจ้าหน้าที่ทาง LINE หรือ Facebook ได้</p>
          <a
            href="/contact"
            className="mt-4 inline-flex rounded-full bg-cherry px-5 py-2.5 text-sm font-medium text-white"
          >
            เลือกช่องทางแชต
          </a>
        </div>
      )}
    </>
  );
}
