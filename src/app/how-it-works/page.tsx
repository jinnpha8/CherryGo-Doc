import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { steps } from "@/config/content";
import { icons } from "@/lib/icons";
import { CtaBanner, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = pageMetadata({
  title: "ขั้นตอนการใช้บริการ",
  description: "ส่งรายละเอียดงาน ประเมินราคา ยืนยัน ชำระเงิน ดำเนินการ และส่งไฟล์งาน",
  path: "/how-it-works",
});

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader band="pink" eyebrow="How It Works" title="ขั้นตอนการใช้บริการ" lead="6 ขั้นตอน ตกลงราคาก่อนเริ่มงานทุกครั้ง" />
      <Section className="py-10 sm:py-14">
        <ol className="relative grid gap-4 border-l-2 border-dashed border-line pl-6 sm:ml-5">
          {steps.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <li key={s.title} className="relative rounded-[var(--radius-card)] bg-paper p-5 ring-1 ring-line">
                <span className="absolute -left-[2.45rem] top-5 inline-flex size-8 items-center justify-center rounded-full bg-cherry text-sm font-semibold text-white ring-4 ring-cream">
                  {i + 1}
                </span>
                <div className="flex items-start gap-3">
                  <Icon className="mt-0.5 size-5 shrink-0 text-cherry" aria-hidden />
                  <div>
                    <h2 className="font-semibold">{s.title}</h2>
                    <p className="mt-1 text-sm text-muted">{s.detail}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </Section>
      <CtaBanner band="yellow" />
    </>
  );
}
