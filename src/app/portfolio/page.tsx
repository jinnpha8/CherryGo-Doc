import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { portfolio, portfolioCategories } from "@/config/content";
import { CtaBanner, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = pageMetadata({
  title: "ผลงาน",
  description: "ตัวอย่างผลงานงานเอกสาร สไลด์ Excel กราฟิก Figma เอกสารระบบ และเว็บไซต์",
  path: "/portfolio",
});

export default function PortfolioPage() {
  const groups = portfolioCategories
    .map((category, index) => ({ category, id: `work-${index}`, works: portfolio.filter((p) => p.category === category) }))
    .filter((g) => g.works.length > 0);

  return (
    <>
      <PageHeader band="lavender" eyebrow="Portfolio" title="ตัวอย่างผลงาน" lead="แยกตามหมวดงาน" />
      <Section className="py-10 sm:py-14">
        <p className="flex items-start gap-2 rounded-2xl bg-mint-soft px-4 py-3 text-sm text-mint-ink">
          <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden />
          ทุกผลงานลบชื่อ ข้อมูลส่วนตัว และข้อมูลที่ระบุตัวตนของลูกค้าออกก่อนเผยแพร่
        </p>

        {groups.length === 0 && <p className="mt-6">กำลังรวบรวมผลงาน</p>}

        <nav className="mt-6 flex flex-wrap gap-2" aria-label="ไปยังหมวด">
          {groups.map(({ category, id }) => (
            <a key={id} href={`#${id}`} className="rounded-full bg-cherry-soft px-3 py-1 text-sm">
              {category}
            </a>
          ))}
        </nav>

        <div className="mt-8 grid gap-8 sm:gap-10">
          {groups.map(({ category, id, works }) => (
            <section key={id} id={id} className="scroll-mt-24">
              <h2 className="text-xl font-semibold">{category}</h2>
              <div className="mt-3 grid gap-3 sm:mt-4 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                {works.map((w) => {
                  const cover = w.images[0];
                  return (
                    <article key={w.id} className="flex overflow-hidden rounded-[var(--radius-card)] bg-paper ring-1 ring-line sm:block">
                      {cover && (
                        <div className="relative w-24 shrink-0 bg-cream sm:aspect-[4/3] sm:w-auto">
                          <Image src={cover.src} alt={cover.alt} fill className="object-cover" sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 96px" />
                        </div>
                      )}
                      <div className="min-w-0 p-4">
                        <h3 className="font-medium">{w.title}</h3>
                        <p className="mt-1 text-sm text-muted">{w.description}</p>
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {w.tools.map((t) => (
                            <li key={t} className="rounded-full bg-cream px-2.5 py-0.5 text-xs text-muted ring-1 ring-line">
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </Section>
      <CtaBanner band="yellow" />
    </>
  );
}
