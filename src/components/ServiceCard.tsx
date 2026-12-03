import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ServiceCategory } from "@/config/services";
import { categoryStartPrice, formatPrice } from "@/config/pricing";
import { icons } from "@/lib/icons";
import { tones } from "@/lib/tones";
import { ServiceItems } from "./ServiceItems";

export function ServiceCard({
  category,
  items,
  query = "",
}: {
  category: ServiceCategory;
  /** items to show (defaults to all); used for search filtering */
  items?: string[];
  query?: string;
}) {
  const Icon = icons[category.icon];
  const tone = tones[category.tone];
  const startPrice = categoryStartPrice(category.id);
  const detailHref = { pathname: "/services", query: { cat: category.id, ...(query && { q: query }) } };

  return (
    <article
      data-reveal
      id={category.id}
      className="flex scroll-mt-48 flex-col rounded-[var(--radius-card)] border border-line bg-paper p-4 sm:p-5"
    >
      <div className="flex items-center gap-3">
        <span className={`inline-flex size-11 shrink-0 items-center justify-center rounded-2xl ${tone.chip}`}>
          <Icon className="size-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-semibold leading-snug">
            <Link href={detailHref} className="underline-offset-4 hover:underline">{category.name}</Link>
          </h2>
          <p className="text-sm text-muted">
            {startPrice === null ? (
              formatPrice(null)
            ) : (
              <>
                เริ่มต้น <strong className="font-semibold text-ink">{startPrice}</strong> บาท
              </>
            )}
          </p>
        </div>
      </div>

      <ServiceItems items={items ?? category.items} chipClass={tone.chip} expanded={!!query} />

      <Link
        href={detailHref}
        className="mt-auto inline-flex min-h-11 items-center gap-1 pt-2 font-medium text-cherry-dark"
      >
        ดูรายละเอียดบริการ <ArrowRight className="size-4" aria-hidden />
      </Link>
    </article>
  );
}
