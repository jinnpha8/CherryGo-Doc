import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { facebookContact, siteConfig } from "@/config/site";

export const bands = {
  green: "bg-band-green",
  yellow: "bg-band-yellow",
  blue: "bg-band-blue",
  pink: "bg-band-pink",
  lavender: "bg-band-lavender",
  peach: "bg-band-peach",
  cream: "bg-cream",
  white: "bg-paper",
} as const;

export type Band = keyof typeof bands;

/** Light, flat card outline used across the site (thin ink ring + short hard shadow). */
export const outlineCard = "rounded-3xl bg-paper ring-2 ring-ink/80 shadow-[0_3px_0_0_rgb(41_37_47/0.8)]";

/**
 * A page section. With `band`, it becomes a full-width pastel stripe with vertical padding.
 * Without `band`, it is just a centred container.
 */
export function Section({
  children,
  band,
  className = "",
  id,
}: {
  children: React.ReactNode;
  band?: Band;
  className?: string;
  id?: string;
}) {
  if (!band)
    return (
      <section id={id} className={`mx-auto max-w-6xl scroll-mt-24 px-4 ${className}`}>
        {children}
      </section>
    );
  return (
    <section id={id} className={`${bands[band]} scroll-mt-20 py-14 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-6xl px-4">{children}</div>
    </section>
  );
}

/** Section heading: small eyebrow, large bold title, optional lead and right-side link. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  action,
  center = false,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  action?: { href: string; label: string };
  center?: boolean;
}) {
  return (
    <div data-reveal className={`mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 ${center ? "flex-col items-center text-center" : ""}`}>
      <div className={center ? "max-w-2xl" : "max-w-3xl"}>
        {eyebrow && <p className="text-sm font-bold uppercase tracking-wider text-cherry-dark">{eyebrow}</p>}
        <h2 className="mt-1 text-3xl font-black leading-tight sm:text-4xl">{title}</h2>
        {lead && <p className="mt-3 text-ink/80">{lead}</p>}
      </div>
      {action && (
        <Link href={action.href} className="inline-flex min-h-11 shrink-0 items-center gap-1 font-semibold text-cherry-dark underline-offset-4 hover:underline">
          {action.label} <ArrowRight className="size-4" aria-hidden />
        </Link>
      )}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  lead,
  band = "green",
}: {
  eyebrow?: string;
  title: string;
  lead?: React.ReactNode;
  band?: Band;
}) {
  return (
    <header className={`${bands[band]} -mt-[4.5rem] pb-10 pt-[6.5rem] sm:pb-14 sm:pt-32`}>
      <div className="mx-auto max-w-6xl px-4">
        {eyebrow && (
          <p className="anim-rise inline-block rounded-full bg-paper px-3 py-0.5 text-sm font-semibold text-cherry-dark">{eyebrow}</p>
        )}
        <h1 className="anim-rise mt-3 text-[2.25rem] font-black leading-tight tracking-tight sm:text-5xl" style={{ ["--i" as string]: 1 }}>
          {title}
        </h1>
        {lead && (
          <div className="anim-rise mt-3 max-w-2xl text-lg text-ink/80" style={{ ["--i" as string]: 2 }}>
            {lead}
          </div>
        )}
      </div>
    </header>
  );
}

/** Rounded pill button with a short hard bottom shadow. White text on cherry only at this size (20px bold). */
export function PillLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  const styles =
    variant === "primary"
      ? "bg-cherry text-white shadow-[0_4px_0_0_var(--color-cherry-dark)] hover:bg-cherry-dark"
      : "bg-paper text-ink ring-2 ring-ink shadow-[0_4px_0_0_var(--color-ink)]";
  const cls = `group inline-flex min-h-14 items-center justify-between gap-4 rounded-full py-3 pl-7 pr-5 text-lg font-semibold transition-[transform,box-shadow,background-color] active:translate-y-1 active:shadow-none ${styles} ${className}`;
  const inner = (
    <>
      {children}
      <ArrowRight className="anim-nudge size-5 shrink-0" strokeWidth={2.5} aria-hidden />
    </>
  );
  if (/^https?:/.test(href))
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Main call to action: open LINE to ask for a quote. */
export function LineQuoteButton({ label = "ทักไลน์ประเมินราคา", className = "" }: { label?: string; className?: string }) {
  return (
    <PillLink href={siteConfig.lineUrl} className={className}>
      <span className="inline-flex items-center gap-2.5">
        <MessageCircle className="size-5" strokeWidth={2.5} aria-hidden />
        {label}
      </span>
    </PillLink>
  );
}

export function SubmitButton() {
  return <LineQuoteButton />;
}

/** Closing call-to-action band used at the bottom of sub-pages. */
export function CtaBanner({ band = "peach" }: { band?: Band }) {
  return (
    <Section band={band}>
      <div data-reveal className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-black sm:text-3xl">ทำไม่เป็น ไม่มีเวลา หรือไม่อยากทำเอง?</h2>
          <p className="mt-2 text-ink/80">ส่งงานมาให้พวกเราช่วยดูได้เลยค่ะ ประเมินราคาฟรี ไม่ต้องสมัครสมาชิก</p>
        </div>
        <div className="flex flex-col items-start gap-3">
          <LineQuoteButton label="ทักไลน์ประเมินราคาฟรี" />
          {facebookContact && (
            <a href={facebookContact.url} target="_blank" rel="noopener noreferrer" className="ml-2 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
              หรือทัก Facebook
            </a>
          )}
        </div>
      </div>
    </Section>
  );
}
