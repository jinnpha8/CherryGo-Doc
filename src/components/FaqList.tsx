import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/config/content";

/** FAQ accordion built on <details>, so it works without JavaScript. */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="grid gap-3">
      {items.map((f) => (
        <details key={f.q} data-reveal className="group rounded-3xl bg-paper ring-1 ring-line open:ring-2 open:ring-ink/70">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
            {f.q}
            <ChevronDown className="size-6 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <p className="px-5 pb-5 text-ink/80">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
