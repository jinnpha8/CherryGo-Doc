import Image from "next/image";
import type { TeamMember } from "@/config/team";
import { tones } from "@/lib/tones";

/** Illustration in a pastel circle with an ink outline and a number badge; floats gently. */
export function TeamPortrait({ member, className = "size-56", float = true }: { member: TeamMember; className?: string; float?: boolean }) {
  return (
    <div className={`relative shrink-0 ${className}`}>
      <div className={`${float ? "anim-float" : ""} relative size-full`} style={{ ["--dur" as string]: "6s" }}>
        <div className={`relative size-full overflow-hidden rounded-full border-[3px] border-ink/80 ${tones[member.tone].bg}`}>
          <Image
            src={member.image}
            alt={member.imageAlt}
            fill
            sizes="(min-width: 1024px) 18rem, 14rem"
            className="translate-y-[6%] scale-[1.15] object-cover object-top"
          />
        </div>
        <span className="absolute -left-1 top-2 inline-flex size-14 items-center justify-center rounded-full bg-cherry text-xl font-black text-white shadow-[0_4px_0_0_var(--color-cherry-dark)] ring-4 ring-paper">
          {member.number}
        </span>
      </div>
    </div>
  );
}
