/** Pastel colour tones. Full class names are listed so Tailwind can detect them. */
export const tones = {
  pink: { bg: "bg-pink-soft", chip: "bg-pink-soft text-pink-ink", ink: "text-pink-ink", ring: "ring-pink-ink/20" },
  mint: { bg: "bg-mint-soft", chip: "bg-mint-soft text-mint-ink", ink: "text-mint-ink", ring: "ring-mint-ink/20" },
  sky: { bg: "bg-sky-soft", chip: "bg-sky-soft text-sky-ink", ink: "text-sky-ink", ring: "ring-sky-ink/20" },
  lavender: { bg: "bg-lavender-soft", chip: "bg-lavender-soft text-lavender-ink", ink: "text-lavender-ink", ring: "ring-lavender-ink/20" },
  peach: { bg: "bg-peach-soft", chip: "bg-peach-soft text-peach-ink", ink: "text-peach-ink", ring: "ring-peach-ink/20" },
  lemon: { bg: "bg-lemon-soft", chip: "bg-lemon-soft text-lemon-ink", ink: "text-lemon-ink", ring: "ring-lemon-ink/20" },
} as const;

export type Tone = keyof typeof tones;
