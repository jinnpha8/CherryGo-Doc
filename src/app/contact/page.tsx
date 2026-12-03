import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { activeContacts, siteConfig } from "@/config/site";
import { ContactIcon, contactTone } from "@/components/ContactIcon";
import { LineQuoteButton, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = pageMetadata({
  title: "ประเมินราคาทาง LINE หรือ Facebook",
  description: "ประเมินราคาทักไลน์ หรือติดต่อทาง Facebook ไม่ต้องสมัครสมาชิก",
  path: "/contact",
});

export default function ContactPage() {
  const line = activeContacts.find((c) => c.id === "line");
  const others = activeContacts.filter((c) => c.id !== "line");

  return (
    <>
      <PageHeader band="peach" eyebrow="Contact" title="ประเมินราคาทาง LINE หรือ Facebook" lead="ส่งรายละเอียดและไฟล์มาในแชตได้เลย ประเมินราคาฟรี ไม่ต้องสมัครสมาชิก" />

      <Section className="py-10 sm:py-14">
        <p className="mb-5 inline-flex items-center gap-2 text-sm text-muted">
          <Clock className="size-4" aria-hidden /> {siteConfig.responseTime}
        </p>

        {line && (
          <div className="grid items-center gap-6 rounded-3xl bg-band-green p-6 sm:grid-cols-[1fr_auto] sm:p-8">
            <div>
              <p className="flex items-center gap-2 text-2xl font-bold">
                <ContactIcon id="line" className="size-6" /> LINE
              </p>
              <p className="mt-1 text-ink/75">{line.note}</p>
              <LineQuoteButton className="mt-5 w-full sm:w-auto" />
            </div>
            {line.qr && (
              <figure className="hidden text-center sm:block">
                <Image src={line.qr} alt="QR Code เพิ่มเพื่อน LINE" width={200} height={200} className="rounded-2xl bg-paper p-2" />
                <figcaption className="mt-2 text-sm text-ink/70">สแกนด้วยมือถือ</figcaption>
              </figure>
            )}
          </div>
        )}

        {others.length > 0 && (
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {others.map((c) => (
              <li key={c.id}>
                <a
                  href={c.url}
                  target={c.id === "email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-3xl bg-paper p-5 ring-1 ring-line"
                >
                  <span className={`inline-flex size-12 shrink-0 items-center justify-center rounded-full ${contactTone[c.id]}`}>
                    <ContactIcon id={c.id} className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{c.id === "facebook" ? "ทัก Facebook ประเมินราคา" : c.label}</span>
                    <span className="block truncate text-muted">{c.handle}</span>
                    {c.note && <span className="mt-1 block text-sm text-cherry-dark">{c.note}</span>}
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 text-muted" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Link href="/payment" className="rounded-3xl bg-band-yellow p-5 font-semibold">
            ช่องทางชำระเงิน →
          </Link>
        </div>
      </Section>
    </>
  );
}
