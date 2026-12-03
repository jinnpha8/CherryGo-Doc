import Link from "next/link";
import { ChevronDown, GraduationCap } from "lucide-react";
import type { TeamMember } from "@/config/team";
import { tones } from "@/lib/tones";
import { TeamPortrait } from "./TeamPortrait";

/** Home-page team card: big illustration, short bio, key skills, expandable full profile. */
export function TeamCard({ member: m }: { member: TeamMember }) {
  const tone = tones[m.tone];
  return (
    <article data-reveal className="flex flex-col rounded-[2rem] bg-paper p-6 ring-2 ring-ink/80 sm:p-8">
      <div className="flex justify-center">
        <TeamPortrait member={m} className="size-52 sm:size-60" />
      </div>
      <p className="mt-6 text-sm font-bold uppercase tracking-wider text-cherry-dark">สมาชิกทีมคนที่ {Number(m.number)}</p>
      <h3 className="mt-1 text-2xl font-black leading-tight">{m.role}</h3>

      <ul className="mt-4 flex flex-wrap gap-2">
        {m.education.map((e) => (
          <li key={e} className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1.5 text-sm font-semibold ring-1 ring-line">
            <GraduationCap className="size-4 text-cherry-dark" aria-hidden />
            {e}
          </li>
        ))}
      </ul>

      {m.summary.map((p) => (
        <p key={p} className="mt-4 text-ink/85">
          {p}
        </p>
      ))}

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="ความถนัด">
        {m.highlights.map((h) => (
          <li key={h} className={`rounded-full px-3 py-1 text-sm ${tone.chip}`}>
            {h}
          </li>
        ))}
      </ul>

      <details className="group mt-6 border-t border-line pt-4">
        <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 font-semibold text-cherry-dark [&::-webkit-details-marker]:hidden">
          อ่านประวัติและความเชี่ยวชาญเพิ่มเติม
          <ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden />
        </summary>
        <div className="mt-3 grid gap-4">
          {m.bio.map((p) => (
            <p key={p} className="text-ink/85">
              {p}
            </p>
          ))}
          {m.groups.map((g) => (
            <div key={g.title}>
              <p className="font-bold">{g.title}</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {g.items.map((item) => (
                  <li key={item} className={`rounded-full px-2.5 py-1 text-sm ${tone.chip}`}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <Link href={`/team#${m.slug}`} className="font-semibold underline underline-offset-4">
            เปิดหน้าประวัติฉบับเต็ม
          </Link>
        </div>
      </details>
    </article>
  );
}
