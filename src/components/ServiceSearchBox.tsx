"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

const suggestions = ["PDF เป็น Word", "จัดรูปเล่ม", "PowerPoint", "Excel", "Figma", "ER Diagram", "แก้ Bug"];

/** Home-page search; sends the query to /services?q=… */
export function ServiceSearchBox() {
  const router = useRouter();
  const [q, setQ] = useState("");

  const go = (query: string) => router.push(`/services?q=${encodeURIComponent(query.trim())}`);

  return (
    <div className="rounded-[var(--radius-card)] bg-paper p-4 ring-1 ring-line sm:p-5">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          go(q);
        }}
        className="flex gap-2"
      >
        <label htmlFor="home-search" className="sr-only">
          ค้นหาบริการ
        </label>
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden />
          <input
            id="home-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ค้นหา เช่น แปลง PDF"
            className="h-12 w-full rounded-full border border-line bg-cream pl-12 pr-4 outline-none focus:border-cherry"
          />
        </div>
        <button type="submit" className="h-12 rounded-full bg-ink px-5 font-medium text-white">
          ค้นหา
        </button>
      </form>
      <div className="mt-3 flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => go(s)}
            className="rounded-full bg-cream px-3 py-1 text-sm text-muted ring-1 ring-line hover:text-ink"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
