import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/config/content";
import { CtaBanner, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = pageMetadata({
  title: "คำถามที่พบบ่อย",
  description: "คำถามเรื่องราคา งานเร่ง การแก้ไขงาน รูปแบบไฟล์ การชำระเงิน และการส่งมอบงาน",
  path: "/faq",
});

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader band="blue" eyebrow="FAQ" title="คำถามที่พบบ่อย" />
      <Section className="py-10 sm:py-14">
        <div className="grid gap-2">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl bg-paper ring-1 ring-line open:ring-cherry/30">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium [&::-webkit-details-marker]:hidden">
                        {f.q}
                        <ChevronDown className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="px-5 pb-5 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>
      <CtaBanner band="green" />
    </>
  );
}
