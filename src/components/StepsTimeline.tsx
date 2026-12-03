import { steps } from "@/config/content";
import { icons } from "@/lib/icons";

/**
 * How-it-works steps. Mobile: vertical timeline. Desktop: 3 × 2 grid.
 * Text wraps freely (no fixed heights, no rounded-full pills) so nothing gets cut off.
 */
export function StepsTimeline() {
  return (
    <ol className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {/* timeline rail — mobile only */}
      <span className="absolute bottom-6 left-[1.375rem] top-6 w-0.5 bg-ink/15 md:hidden" aria-hidden />
      {steps.map((s, i) => {
        const Icon = icons[s.icon];
        return (
          <li key={s.title} data-reveal style={{ ["--i" as string]: i % 3 }} className="relative flex gap-4 md:flex-col md:gap-3 md:rounded-3xl md:bg-paper md:p-6">
            <span className="relative z-10 inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-cherry-dark text-lg font-black text-white ring-4 ring-band-pink md:ring-0">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0 flex-1 rounded-3xl bg-paper p-4 md:bg-transparent md:p-0">
              <p className="flex items-start gap-2 text-lg font-bold leading-snug">
                <Icon className="mt-1 size-5 shrink-0 text-cherry-dark" aria-hidden />
                <span>{s.title}</span>
              </p>
              <p className="mt-1.5 text-ink/80">{s.detail}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
