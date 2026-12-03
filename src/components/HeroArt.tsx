import Image from "next/image";
import { FileText, Laptop, Palette, Presentation, Sheet, Store } from "lucide-react";
import { team } from "@/config/team";

/**
 * Hero illustration: the two team members in large circles, surrounded by small bubbles for
 * everyday work (documents, laptop, spreadsheet, slides, design, shop), joined by dashed arrows.
 * Bubbles pop in then float; animations live in globals.css.
 */
const bubbles = [
  { Icon: FileText, label: "เอกสาร", x: 2, y: 6, size: 19, fill: "bg-band-peach", ink: "text-peach-ink", dur: 5 },
  { Icon: Sheet, label: "Excel", x: 80, y: 2, size: 18, fill: "bg-band-blue", ink: "text-sky-ink", dur: 5.6 },
  { Icon: Presentation, label: "สไลด์", x: 82, y: 40, size: 17, fill: "bg-band-yellow", ink: "text-lemon-ink", dur: 4.6 },
  { Icon: Store, label: "ร้านค้า", x: 0, y: 46, size: 18, fill: "bg-band-pink", ink: "text-pink-ink", dur: 5.2 },
  { Icon: Palette, label: "ออกแบบ", x: 40, y: 82, size: 17, fill: "bg-band-lavender", ink: "text-lavender-ink", dur: 6 },
  { Icon: Laptop, label: "คอม", x: 84, y: 78, size: 16, fill: "bg-paper", ink: "text-cherry-dark", dur: 4.8 },
];

export function HeroArt() {
  const [longHairMember, shortHairMember] = team;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[30rem]" aria-hidden>
      <svg viewBox="0 0 100 100" className="anim-fade absolute inset-0 size-full text-ink/60 [animation-delay:900ms]" fill="none">
        <g stroke="currentColor" strokeWidth="0.5" strokeDasharray="1.4 1.4" strokeLinecap="round" className="anim-march">
          <path d="M20 16 C 26 18, 30 20, 33 24" />
          <path d="M80 12 C 74 14, 70 18, 68 22" />
          <path d="M18 56 C 22 58, 26 58, 28 57" />
          <path d="M82 50 C 78 52, 76 56, 75 60" />
          <path d="M48 82 C 50 78, 52 76, 55 74" />
        </g>
      </svg>

      {/* Member 01 — large */}
      {longHairMember && (
        <div className="anim-pop absolute left-[18%] top-[10%] size-[56%]" style={{ ["--i" as string]: 0 }}>
          <div className="anim-float relative size-full overflow-hidden rounded-full border-[3px] border-ink/80 bg-band-peach" style={{ ["--dur" as string]: "7s" }}>
            <Image src={longHairMember.image} alt="" fill priority sizes="(min-width:1024px) 17rem, 56vw" className="object-cover object-top" />
          </div>
        </div>
      )}
      {/* Member 02 — smaller, overlapping */}
      {shortHairMember && (
        <div className="anim-pop absolute bottom-[14%] right-[14%] size-[40%]" style={{ ["--i" as string]: 1 }}>
          <div className="anim-float relative size-full overflow-hidden rounded-full border-[3px] border-ink/80 bg-band-blue" style={{ ["--dur" as string]: "6s", ["--float-delay" as string]: "-2s" }}>
            <Image src={shortHairMember.image} alt="" fill priority sizes="(min-width:1024px) 12rem, 40vw" className="object-cover object-top" />
          </div>
        </div>
      )}

      {bubbles.map(({ Icon, label, x, y, size, fill, ink, dur }, i) => (
        <div key={label} className="anim-pop absolute" style={{ left: `${x}%`, top: `${y}%`, width: `${size}%`, height: `${size}%`, ["--i" as string]: i + 2 }}>
          <div
            className={`anim-float flex size-full flex-col items-center justify-center rounded-full border-[3px] border-ink/80 ${fill}`}
            style={{ ["--dur" as string]: `${dur}s`, ["--float-delay" as string]: `${-i * 0.7}s` }}
          >
            <Icon className={`size-[42%] ${ink}`} strokeWidth={1.75} />
            <span className="hidden text-xs font-bold lg:block">{label}</span>
          </div>
        </div>
      ))}

      {/* Sticker */}
      <div className="anim-pop absolute left-[2%] top-[70%] size-[24%]" style={{ ["--i" as string]: bubbles.length + 2 }}>
        <div className="anim-wobble flex size-full flex-col items-center justify-center rounded-full bg-cherry-dark text-center text-white ring-4 ring-paper">
          <span className="text-xs font-semibold leading-tight sm:text-sm">ประเมินราคา</span>
          <span className="text-xl font-black leading-tight sm:text-3xl">ฟรี!</span>
        </div>
      </div>
    </div>
  );
}
