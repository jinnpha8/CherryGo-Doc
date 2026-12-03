import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Landmark, MessageCircle, Zap } from "lucide-react";
import { audiences, faqs, finalCta, hero, paymentSteps, scenarios, scenariosNote, whyUs } from "@/config/content";
import { serviceCategories, totalServiceCount } from "@/config/services";
import { categoryStartPrice, formatPrice, popularPrices, pricingNote, rushFees, rushNote } from "@/config/pricing";
import { facebookContact, siteConfig, xContact } from "@/config/site";
import { team, teamClosing } from "@/config/team";
import { HeroArt } from "@/components/HeroArt";
import { HomeSearch } from "@/components/HomeSearch";
import { TeamCard } from "@/components/TeamCard";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { StepsTimeline } from "@/components/StepsTimeline";
import { FaqList, faqJsonLd } from "@/components/FaqList";
import { ContactIcon } from "@/components/ContactIcon";
import { LineQuoteButton, PillLink, Section, SectionHeading, outlineCard } from "@/components/ui";
import { icons } from "@/lib/icons";
import { tones } from "@/lib/tones";

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)).replace(/</g, "\\u003c") }} />

      {/* ── 1 · Hero ── */}
      <section className="-mt-[4.5rem] bg-band-green pb-14 pt-[6.5rem] sm:pb-20 sm:pt-32">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <h1 className="anim-rise text-[2.6rem] font-black leading-[1.15] tracking-tight sm:text-6xl">
              <span className="marker">{hero.headline}</span>
            </h1>
            <p className="anim-rise mt-4 text-2xl font-bold sm:text-3xl" style={{ ["--i" as string]: 1 }}>
              {hero.subheadline}
            </p>
            {hero.description.map((p, i) => (
              <p key={p} className="anim-rise mt-3 max-w-xl text-ink/85" style={{ ["--i" as string]: 2 + i }}>
                {p}
              </p>
            ))}
            <ul className="anim-rise mt-5 grid gap-2 sm:grid-cols-2" style={{ ["--i" as string]: 4 }}>
              {hero.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2 font-medium">
                  <span className="mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-paper">
                    <Check className="size-3.5 text-mint-ink" strokeWidth={3.5} aria-hidden />
                  </span>
                  {pt}
                </li>
              ))}
            </ul>
            <div className="anim-rise mt-8 flex flex-col gap-4 sm:flex-row" style={{ ["--i" as string]: 5 }}>
              <PillLink href="/contact">ส่งงานประเมินราคา</PillLink>
              <PillLink href="/services" variant="secondary">
                ดูบริการทั้งหมด
              </PillLink>
            </div>
          </div>
          <HeroArt />
        </div>
      </section>

      {/* ── 2 · Search + 3 · Audiences ── */}
      <Section band="cream">
        <HomeSearch />

        <div className="mt-16">
          <SectionHeading eyebrow="ลูกค้าของเรา" title="เราช่วยใครได้บ้าง?" lead="ไม่ว่าจะเรียน ทำงาน หรือมีร้านของตัวเอง ส่งงานมาให้เราช่วยได้" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((a, i) => {
              const Icon = icons[a.icon];
              return (
                <li key={a.title} data-reveal style={{ ["--i" as string]: i % 3 }} className="flex gap-4 rounded-3xl bg-paper p-5 ring-1 ring-line">
                  <span className={`inline-flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-ink/80 ${tones[a.tone].bg}`}>
                    <Icon className={`size-6 ${tones[a.tone].ink}`} aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{a.title}</h3>
                    <p className="mt-1 text-ink/80">{a.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      {/* ── 4 · Service categories ── */}
      <Section band="yellow" id="categories">
        <SectionHeading
          title="มีงานอะไรให้เราช่วยบ้าง?"
          lead={`${serviceCategories.length} หมวด รวม ${totalServiceCount} บริการ ตั้งแต่งานเอกสารทั่วไปจนถึงงานร้านค้าและงานคอมพิวเตอร์`}
          action={{ href: "/services", label: "ดูบริการทั้งหมด" }}
        />
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {serviceCategories.map((c, i) => {
            const Icon = icons[c.icon];
            const start = categoryStartPrice(c.id);
            return (
              <li key={c.id} data-reveal style={{ ["--i" as string]: i % 3 }}>
                <Link href={`/services/${c.id}`} className={`lift flex h-full gap-4 p-5 ${outlineCard}`}>
                  <span className={`inline-flex size-12 shrink-0 items-center justify-center rounded-full ${tones[c.tone].chip}`}>
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="text-sm font-bold text-muted">{c.number}</span>
                    <span className="block text-lg font-bold leading-snug">{c.name}</span>
                    <span className="mt-1 block text-ink/75">{c.summary}</span>
                    <span className="mt-3 flex items-center justify-between gap-2">
                      <span className="text-sm text-muted">{start === null ? "ประเมินราคา" : `เริ่มต้น ${formatPrice(start)}`}</span>
                      <ArrowRight className="size-5 text-cherry-dark" aria-hidden />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div data-reveal className="mt-6 flex flex-wrap items-center gap-3 rounded-3xl bg-paper p-5">
          <p className="flex-1 font-semibold">หาบริการที่ต้องการไม่เจอ? ไม่ต้องเลือกหมวด เล่ารายละเอียดมาได้เลย</p>
          <a href={siteConfig.lineUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-cherry-dark px-5 font-semibold text-white">
            <MessageCircle className="size-4" aria-hidden /> สอบถามงานอื่น ๆ
          </a>
        </div>
      </Section>

      {/* ── 5 · Popular services & pricing ── */}
      <Section band="cream" id="pricing">
        <SectionHeading title="ราคาชัดเจน คุยกันก่อนเริ่มงาน" lead={pricingNote} action={{ href: "/pricing", label: "ดูตารางราคาทั้งหมด" }} />
        <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <ul data-reveal className="divide-y divide-line overflow-hidden rounded-3xl bg-paper ring-1 ring-line">
            {popularPrices.map((p) => (
              <li key={p.label} className="flex items-center justify-between gap-4 px-5 py-4">
                <span className="font-semibold">{p.label}</span>
                <span className="shrink-0 text-right">
                  <span className="text-sm text-muted">เริ่มต้น </span>
                  <span className="text-lg font-bold">{formatPrice(p.price, p.unit)}</span>
                </span>
              </li>
            ))}
          </ul>
          <div data-reveal className="rounded-3xl bg-band-peach p-5 sm:p-6">
            <p className="flex items-center gap-2 text-lg font-bold">
              <Zap className="size-5 text-peach-ink" aria-hidden /> งานเร่ง
            </p>
            <ul className="mt-3 grid gap-2">
              {rushFees.map((r) => (
                <li key={r.within} className="flex items-center justify-between rounded-2xl bg-paper px-4 py-3">
                  <span>{r.within}</span>
                  <strong>{r.extra}</strong>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-ink/80">{rushNote}</p>
          </div>
        </div>
      </Section>

      {/* ── 6 · Example jobs ── */}
      <Section band="pink">
        <SectionHeading title="งานจุกจิกแค่ไหน ก็ส่งมาให้เราดูได้" lead={scenariosNote} />
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {scenarios.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <li key={s.who + s.want} data-reveal style={{ ["--i" as string]: i % 5 }}>
                <Link href={`/services/${s.categoryId}`} className="lift flex h-full items-center gap-3 rounded-3xl bg-paper p-4 lg:flex-col lg:items-start">
                  <span className={`inline-flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-ink/80 ${tones[s.tone].bg}`}>
                    <Icon className={`size-6 ${tones[s.tone].ink}`} aria-hidden />
                  </span>
                  <span>
                    <span className="block font-bold">{s.who}</span>
                    <span className="block text-ink/80">{s.want}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* ── 7 · Why CherryGo ── */}
      <Section band="cream">
        <SectionHeading eyebrow="Why CherryGo?" title="ทำไมต้องเลือก CherryGo?" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((w, i) => {
            const Icon = icons[w.icon];
            return (
              <li key={w.title} data-reveal style={{ ["--i" as string]: i % 3 }} className="rounded-3xl bg-paper p-6 ring-1 ring-line">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-band-green">
                  <Icon className="size-6 text-mint-ink" aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-bold">{w.title}</h3>
                <p className="mt-1 text-ink/80">{w.text}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* ── 8 · Team ── */}
      <Section band="blue" id="team">
        <SectionHeading
          eyebrow="Meet Our Team"
          title="รู้จักทีมงาน"
          lead="ทีมเล็ก ๆ ที่มีความสามารถหลากหลาย พร้อมช่วยจัดการทั้งงานทั่วไปและงานเฉพาะทาง"
          action={{ href: "/team", label: "หน้าทีมงาน" }}
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {team.map((m) => (
            <TeamCard key={m.number} member={m} />
          ))}
        </div>
        <div data-reveal className="mt-8 rounded-[2rem] bg-paper p-6 text-center sm:p-10">
          <p className="text-sm font-bold uppercase tracking-wider text-cherry-dark">{siteConfig.brandLine}</p>
          {teamClosing.map((line, i) => (
            <p key={line} className={i === teamClosing.length - 1 ? "mx-auto mt-3 max-w-2xl text-xl font-bold" : "mt-3 text-ink/85"}>
              {line}
            </p>
          ))}
        </div>
      </Section>

      {/* ── 9 · Portfolio ── */}
      <Section band="cream" id="portfolio">
        <SectionHeading title="ตัวอย่างงานที่เราช่วยคุณได้" action={{ href: "/portfolio", label: "ดูผลงานทั้งหมด" }} />
        <PortfolioGallery limit={3} />
      </Section>

      {/* ── 10 · How it works ── */}
      <Section band="pink" id="how-it-works">
        <SectionHeading title="จ้างงานง่าย ไม่ต้องผ่านขั้นตอนยุ่งยาก" action={{ href: "/how-it-works", label: "รายละเอียดขั้นตอน" }} />
        <StepsTimeline />
      </Section>

      {/* ── 11 · Submit your work ── */}
      <Section band="cream" id="submit">
        <SectionHeading title="มีงานอะไร ส่งมาให้เราช่วยดูได้เลย" lead="เลือกช่องทางที่สะดวก ไม่ต้องสมัครสมาชิก ประเมินราคาฟรี" />
        <div className="grid gap-5 md:grid-cols-2">
          <div data-reveal className="flex flex-col rounded-[2rem] bg-band-green p-6 sm:p-8">
            <p className="flex items-center gap-2 text-xl font-bold">
              <ContactIcon id="line" className="size-6" /> ทักไลน์ — เร็วที่สุด
            </p>
            <p className="mt-2 flex-1 text-ink/85">ส่งรายละเอียด รูป หรือไฟล์ในแชตได้เลย {siteConfig.responseTime}</p>
            <LineQuoteButton className="mt-5 self-start" />
          </div>
          {facebookContact && <div data-reveal className="flex flex-col rounded-[2rem] bg-paper p-6 ring-2 ring-ink/80 sm:p-8" style={{ ["--i" as string]: 1 }}>
            <p className="flex items-center gap-2 text-xl font-bold">
              <ContactIcon id="facebook" className="size-6" /> ทัก Facebook
            </p>
            <p className="mt-2 flex-1 text-ink/85">บอกประเภทงาน รายละเอียด งบประมาณ วันที่ต้องการ และแนบไฟล์หรือลิงก์</p>
            <PillLink href={facebookContact.url} variant="secondary" className="mt-5 self-start">
              ทัก Facebook ประเมินราคา
            </PillLink>
          </div>}
        </div>
      </Section>

      {/* ── 12 · Payment ── */}
      <Section band="yellow" id="payment">
        <SectionHeading title="ชำระเงินอย่างไร?" lead="ไม่มีการเก็บเงินก่อนตกลงราคา ทุกขั้นตอนแจ้งให้ทราบชัดเจน" action={{ href: "/payment", label: "ดูช่องทางชำระเงิน" }} />
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {paymentSteps.map((s, i) => (
            <li key={s} data-reveal style={{ ["--i" as string]: i % 3 }} className="flex items-center gap-3 rounded-3xl bg-paper p-4">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-band-yellow font-bold">{i + 1}</span>
              <span className="font-medium">{s}</span>
            </li>
          ))}
        </ol>
        <p data-reveal className="mt-5 flex items-center gap-2 text-ink/80">
          <Landmark className="size-5 shrink-0" aria-hidden /> โอนผ่านบัญชีธนาคารหรือ QR พร้อมเพย์ ในชื่อบัญชีของทีมงานเท่านั้น
        </p>
      </Section>

      {/* ── 13 · FAQ ── */}
      <Section band="cream" id="faq">
        <SectionHeading title="คำถามที่พบบ่อย" action={{ href: "/faq", label: "หน้า FAQ" }} />
        <div className="mx-auto max-w-3xl">
          <FaqList items={faqs} />
        </div>
      </Section>

      {/* ── 14 · Final CTA ── */}
      <Section band="green">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div data-reveal>
            <h2 className="text-[2rem] font-black leading-tight sm:text-5xl">{finalCta.headline}</h2>
            <p className="mt-4 text-xl font-bold">{finalCta.lead}</p>
            <p className="mt-3 max-w-2xl text-ink/85">{finalCta.body}</p>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <LineQuoteButton label="ทักไลน์ประเมินราคาฟรี" />
              {facebookContact && <PillLink href={facebookContact.url} variant="secondary">
                ทัก Facebook
              </PillLink>}
              {xContact && (
                <PillLink href={xContact.url} variant="secondary">
                  ติดต่อผ่าน X
                </PillLink>
              )}
            </div>
            <p className="mt-8 text-lg font-black">
              {siteConfig.name} <span className="font-semibold text-ink/70">· {siteConfig.concept}</span>
            </p>
          </div>
          <div data-reveal className="hidden items-end justify-center lg:flex">
            {team.map((m, i) => (
              <div key={m.number} className={`relative overflow-hidden rounded-full border-[3px] border-ink/80 bg-paper ${i ? "-ml-8 size-44" : "size-56"}`}>
                <Image src={m.image} alt="" fill sizes="14rem" className="translate-y-[4%] scale-[1.12] object-cover object-top" />
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
