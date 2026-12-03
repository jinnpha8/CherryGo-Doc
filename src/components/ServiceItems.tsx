"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const LIMIT = 6;

export function ServiceItems({ items, chipClass, expanded = false }: { items: string[]; chipClass: string; expanded?: boolean }) {
  const [open, setOpen] = useState(expanded);
  const showAll = open || expanded || items.length <= LIMIT + 1;
  const list = showAll ? items : items.slice(0, LIMIT);

  return (
    <div className="mt-3">
      <ul className="flex flex-wrap gap-1.5">
        {list.map((item) => (
          <li key={item} className={`rounded-full px-2.5 py-1 text-sm ${chipClass}`}>
            {item}
          </li>
        ))}
      </ul>
      {!showAll && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-1 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-muted"
        >
          ดูอีก {items.length - LIMIT} รายการ <ChevronDown className="size-4" aria-hidden />
        </button>
      )}
    </div>
  );
}
