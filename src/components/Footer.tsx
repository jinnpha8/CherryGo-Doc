import Image from "next/image";
import Link from "next/link";
import { serviceCategories } from "@/config/services";
import { activeContacts, navLinks, siteConfig } from "@/config/site";
import { ContactIcon } from "./ContactIcon";
import { Logo } from "./Logo";

const informationLinks = [
  ...navLinks
    .filter(({ href }) => href !== "/" && href !== "/contact")
    .map((link) => ({
      ...link,
      label: { "/how-it-works": "ขั้นตอนการจ้างงาน", "/team": "ทีมงาน" }[link.href] ?? link.label,
    })),
  { href: "/contact", label: "ส่งงาน" },
];

const policyLabels = [
  "เงื่อนไขการให้บริการ",
  "นโยบายความเป็นส่วนตัว",
  "เงื่อนไขการแก้ไขงาน",
  "เงื่อนไขการยกเลิกและคืนเงิน",
];

const textLink = "underline-offset-4 hover:underline focus-visible:underline";
const heading = "mb-3 text-sm font-bold tracking-wide";
const list = "grid gap-2 leading-relaxed";

export function Footer() {
  return (
    <footer className="border-t border-line bg-cream font-sans text-ink">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-x-8 gap-y-9 py-10 md:grid-cols-2 md:py-14 lg:grid-cols-[1.25fr_1.15fr_1fr_1fr]">
          <section aria-label="เกี่ยวกับ CherryGo">
            <Link href="/" className="inline-flex items-center gap-2.5 text-xl font-bold">
              <Logo className="size-8" />
              {siteConfig.name}
            </Link>
            <p className="mt-3 max-w-xs leading-relaxed">{siteConfig.tagline}</p>
            <p className="mt-1 max-w-xs leading-relaxed">{siteConfig.concept}</p>
            <a
              href={siteConfig.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-cherry px-4 py-2 text-sm font-semibold hover:bg-cherry-soft focus-visible:bg-cherry-soft"
            >
              <ContactIcon id="line" className="size-4" />
              ทักไลน์ประเมินราคา
            </a>
          </section>

          <nav aria-label="หมวดหมู่บริการ">
            <h2 className={heading}>Services</h2>
            <ul className={list}>
              {serviceCategories.map(({ id, name }) => (
                <li key={id}>
                  <Link href={`/services?cat=${id}`} className={textLink}>
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="ข้อมูลเว็บไซต์">
            <h2 className={heading}>Information</h2>
            <ul className={list}>
              {informationLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className={textLink}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <section aria-label="ช่องทางติดต่อ">
            <h2 className={heading}>Contact</h2>
            <ul className={list}>
              {activeContacts.filter(({ id }) => id === "line" || id === "facebook").map((contact) => (
                <li key={contact.id}>
                  <a
                    href={contact.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 ${textLink}`}
                  >
                    <ContactIcon id={contact.id} className="size-4" />
                    {contact.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 max-w-xs leading-relaxed">
              ส่งรายละเอียดงานให้เราประเมินราคาฟรีก่อนเริ่มงาน
            </p>
            <Image
              src="/cherrygo-footer-contact.webp"
              alt=""
              width={224}
              height={384}
              className="mt-4 h-auto w-24 sm:w-28"
            />
          </section>
        </div>

        <div className="border-t border-line pt-5 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:pb-6">
          <ul aria-label="นโยบายและเงื่อนไข" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {policyLabels.map((label) => <li key={label}>{label}</li>)}
          </ul>
          <div className="mt-5 flex flex-wrap justify-between gap-x-6 gap-y-2 text-sm lg:pr-20">
            <p>© 2026 CherryGo. All rights reserved.</p>
            <p lang="en">Made with care, delivered with love. <span className="font-bold text-cherry" aria-hidden="true">♡</span></p>
          </div>
        </div>
      </div>
    </footer>
  );
}
