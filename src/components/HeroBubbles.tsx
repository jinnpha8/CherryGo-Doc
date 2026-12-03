import { Code, FileText, Palette, PenTool, Presentation, Sheet } from "lucide-react";
import { lowestStartPrice } from "@/config/pricing";

/**
 * Hero illustration: pastel circles holding work icons, joined by marching dashed arrows,
 * with a wobbling price sticker. Bubbles pop in one by one, then float gently.
 * Pure SVG/CSS (animations live in globals.css), no stock photos.
 */
const bubbles = [
  { Icon: FileText, label: "เอกสาร", x: 30, y: 4, size: 38, fill: "bg-band-peach", ink: "text-peach-ink", dur: 6 },
  { Icon: Presentation, label: "สไลด์", x: 72, y: 16, size: 27, fill: "bg-band-blue", ink: "text-sky-ink", dur: 4.6 },
  { Icon: Sheet, label: "Excel", x: 4, y: 40, size: 25, fill: "bg-band-lavender", ink: "text-lavender-ink", dur: 5.2 },
  { Icon: PenTool, label: "Figma", x: 70, y: 52, size: 28, fill: "bg-band-pink", ink: "text-pink-ink", dur: 5.6 },
  { Icon: Code, label: "โค้ด", x: 6, y: 68, size: 30, fill: "bg-band-yellow", ink: "text-lemon-ink", dur: 4.8 },
  { Icon: Palette, label: "กราฟิก", x: 38, y: 50, size: 30, fill: "bg-paper", ink: "text-cherry-dark", dur: 6.4 },
];

export function HeroBubbles() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]" aria-hidden>
      <svg viewBox="0 0 100 100" className="anim-fade absolute inset-0 size-full text-ink/70 [animation-delay:900ms]" fill="none">
        <g stroke="currentColor" strokeWidth="0.6" strokeDasharray="1.6 1.6" strokeLinecap="round" className="anim-march">
          <path d="M44 44 C 48 52, 52 54, 54 56" />
          <path d="M66 28 C 70 30, 72 30, 74 30" />
          <path d="M20 55 C 26 60, 34 62, 40 62" />
          <path d="M66 70 C 70 70, 72 68, 74 66" />
          <path d="M28 40 C 30 34, 32 30, 34 26" />
        </g>
        <g fill="currentColor">
          <path d="M74 30 l-2.2 -1.6 l0.4 3.2z" />
          <path d="M34 26 l-2.4 1 l2.6 1.8z" />
        </g>
      </svg>

      {bubbles.map(({ Icon, label, x, y, size, fill, ink, dur }, i) => (
        <div
          key={label}
          className="anim-pop absolute"
          style={{ left: `${x}%`, top: `${y}%`, width: `${size}%`, height: `${size}%`, ["--i" as string]: i }}
        >
          <div
            className={`anim-float flex size-full flex-col items-center justify-center rounded-full border-[3px] border-ink/80 ${fill}`}
            style={{ ["--dur" as string]: `${dur}s`, ["--float-delay" as string]: `${-i * 0.8}s` }}
          >
            <Icon className={`size-[38%] ${ink}`} strokeWidth={1.75} />
            <span className="mt-0.5 hidden text-sm font-bold sm:block">{label}</span>
          </div>
        </div>
      ))}

      {/* Price sticker */}
      <div className="anim-pop absolute bottom-[2%] right-[2%] size-[30%]" style={{ ["--i" as string]: bubbles.length + 1 }}>
        <div className="anim-wobble flex size-full flex-col items-center justify-center rounded-full bg-cherry text-white shadow-[0_5px_0_0_var(--color-cherry-dark)] ring-4 ring-paper">
          <span className="text-xs font-semibold sm:text-base">เริ่มต้น</span>
          <span className="text-2xl font-black leading-none sm:text-4xl">{lowestStartPrice}.-</span>
        </div>
      </div>
    </div>
  );
}
