import type { Metadata } from "next";
import { Check, ChevronDown, GraduationCap, Heart } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { team, teamIntro, whySmallJobs, type TeamMember } from "@/config/team";
import { tones } from "@/lib/tones";
import { TeamPortrait } from "@/components/TeamPortrait";
import { CtaBanner, LineQuoteButton, PageHeader, Section, type Band } from "@/components/ui";

export const metadata: Metadata = pageMetadata({
  title: "ทีมงาน — ทำความรู้จักพวกเรา",
  description:
    "ทีมรับงานออนไลน์ขนาดเล็ก ถนัดงานเอกสาร งานออกแบบ ธุรกิจ IT การพัฒนาซอฟต์แวร์ UI/UX และงานวิจัย ประสบการณ์ระดับมืออาชีพในราคาที่เข้าถึงได้",
  path: "/team",
});

const memberBands: Band[] = ["cream", "blue"];

export default function TeamPage() {
  return (
    <>
      <PageHeader
        band="lavender"
        eyebrow={teamIntro.eyebrow}
        title={teamIntro.title}
        lead={
          <>
            {teamIntro.lead.map((p) => (
              <span key={p} className="mt-3 block first:mt-0">
                {p}
              </span>
            ))}
          </>
        }
      />

      {team.map((m, i) => (
        <MemberSection key={m.number} member={m} band={memberBands[i % memberBands.length]} />
      ))}

      {/* Why small jobs */}
      <Section band="yellow">
        <div className="mx-auto max-w-3xl">
          <h2 data-reveal className="text-3xl font-black sm:text-4xl">
            {whySmallJobs.title}
          </h2>
          <p data-reveal className="mt-4 text-xl font-bold">
            {whySmallJobs.lead}
          </p>
          {whySmallJobs.body.map((p) => (
            <p key={p} data-reveal className="mt-4 text-ink/80">
              {p}
            </p>
          ))}

          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {whySmallJobs.promises.map((p, i) => (
              <li key={p} data-reveal style={{ ["--i" as string]: i }} className="flex items-center gap-3 rounded-3xl bg-paper p-4 font-semibold">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-band-green">
                  <Check className="size-5 text-mint-ink" strokeWidth={3} aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>

          <p data-reveal className="mt-10 text-2xl font-bold">
            {whySmallJobs.tagline}
          </p>
          <p className="mt-4 text-[2rem] font-black leading-tight sm:text-5xl">
            {whySmallJobs.motto.map((line, i) => (
              <span key={line} data-reveal style={{ ["--i" as string]: i }} className="block">
                {line}
              </span>
            ))}
          </p>

          <div data-reveal className="mt-10 rounded-3xl bg-paper p-6 ring-2 ring-ink/80 shadow-[0_5px_0_0_rgb(45_40_51/0.8)] sm:p-8">
            <p className="text-xl font-bold">
              {whySmallJobs.ending.replace(" ♡", "")}{" "}
              <Heart className="inline size-6 fill-cherry text-cherry anim-wobble" aria-label="หัวใจ" />
            </p>
            <LineQuoteButton label="ทักไลน์คุยกันเลย" className="mt-6" />
          </div>
        </div>
      </Section>

      <CtaBanner band="green" />
    </>
  );
}

function MemberSection({ member: m, band }: { member: TeamMember; band: Band }) {
  const tone = tones[m.tone];
  const single = m.groups.length === 1;

  return (
    <Section band={band}>
      <div className="grid gap-8 lg:grid-cols-[18rem_1fr] lg:gap-12">
        <div className="flex flex-col items-center lg:sticky lg:top-28 lg:self-start">
          <TeamPortrait member={m} className="size-56 sm:size-64 lg:size-72" />
        </div>

        <div>
          <p data-reveal className="text-sm font-bold uppercase tracking-wider text-cherry-dark">
            Team member {m.number}
          </p>
          <h2 data-reveal className="mt-1 text-[1.75rem] font-black leading-tight sm:text-4xl">
            {m.role}
          </h2>

          <ul data-reveal className="mt-4 flex flex-wrap gap-2">
            {m.education.map((e) => (
              <li key={e} className="inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 font-semibold ring-2 ring-ink/80">
                <GraduationCap className="size-5 text-cherry" aria-hidden />
                {e}
              </li>
            ))}
          </ul>

          {m.bio.map((p) => (
            <p key={p} data-reveal className="mt-4 text-ink/85">
              {p}
            </p>
          ))}

          {single ? (
            <div data-reveal className="mt-6 rounded-3xl bg-paper p-5 sm:p-6">
              <h3 className="text-xl font-bold">{m.groups[0].title}</h3>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {m.groups[0].items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className={`mt-1 size-5 shrink-0 ${tone.ink}`} strokeWidth={3} aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="mt-6 grid gap-3">
              {m.groups.map((g, i) => (
                <details key={g.title} data-reveal open={i === 0} className="group rounded-3xl bg-paper">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                    <span className="text-lg font-bold leading-snug">{g.title}</span>
                    <ChevronDown className="size-6 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
                  </summary>
                  <div className="px-5 pb-5">
                    {g.intro && <p className="mb-4 text-ink/80">{g.intro}</p>}
                    <ul className="flex flex-wrap gap-2">
                      {g.items.map((item) => (
                        <li key={item} className={`rounded-full px-3 py-1.5 text-sm ${tone.chip}`}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              ))}
            </div>
          )}

          {m.closing && (
            <p data-reveal className="mt-6 rounded-3xl bg-band-pink p-5 text-lg font-semibold">
              {m.closing}
            </p>
          )}
        </div>
      </div>
    </Section>
  );
}
