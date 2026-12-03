import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { Landmark, ReceiptText, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CopyButton } from "@/components/CopyButton";
import { LineQuoteButton, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = pageMetadata({
  title: "ช่องทางชำระเงิน",
  description: "โอนผ่านบัญชีคลิกซ์ (Clicx) หรือสแกน QR พร้อมเพย์ หลังยืนยันราคาแล้ว และส่งสลิปทาง LINE",
  path: "/payment",
});

/** Thai bank-style grouping: 110-7-96503-6 */
const formatAccount = (n: string) => (n.length === 10 ? `${n.slice(0, 3)}-${n.slice(3, 4)}-${n.slice(4, 9)}-${n.slice(9)}` : n);

export default function PaymentPage() {
  const p = siteConfig.payment;

  return (
    <>
      <PageHeader band="yellow" eyebrow="Payment" title="ช่องทางชำระเงิน" lead="โอนหลังจากยืนยันราคาและกำหนดส่งกันแล้วเท่านั้น" />

      <Section className="max-w-3xl py-10 sm:py-14">
        <p className="flex items-start gap-2 rounded-2xl bg-band-green px-4 py-3 font-medium">
          <ShieldCheck className="mt-1 size-5 shrink-0" aria-hidden />
          <span>
            โอนเข้าบัญชีชื่อ <strong>{p.accountName}</strong> เท่านั้น และโอนตามยอดที่ตกลงกันในแชต
          </span>
        </p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {/* Bank account */}
          <div className="rounded-3xl bg-paper p-5 ring-2 ring-ink/80 shadow-[0_5px_0_0_rgb(45_40_51/0.8)]">
            <p className="flex items-center gap-2 font-bold">
              <Landmark className="size-5 text-cherry" aria-hidden /> โอนผ่านบัญชีธนาคาร
            </p>
            <dl className="mt-4 grid gap-3">
              <div>
                <dt className="text-sm text-muted">ธนาคาร</dt>
                <dd className="font-semibold">{p.bankName}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">ชื่อบัญชี</dt>
                <dd className="font-semibold">{p.accountName}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted">เลขที่บัญชี</dt>
                <dd className="mt-1 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-2xl font-black tracking-wide tabular-nums">{formatAccount(p.accountNumber)}</span>
                  <CopyButton value={p.accountNumber} label="คัดลอกเลขบัญชี" />
                </dd>
              </div>
            </dl>
          </div>

          {/* PromptPay QR */}
          <div className="rounded-3xl bg-paper p-5 ring-2 ring-ink/80 shadow-[0_5px_0_0_rgb(45_40_51/0.8)]">
            <p className="font-bold">สแกน QR พร้อมเพย์</p>
            <p className="text-sm text-muted">รับเงินได้จากทุกธนาคาร · บนมือถือกดค้างที่รูปเพื่อบันทึก แล้วสแกนจากแอปธนาคาร</p>
            <Image
              src={p.promptPayQr}
              alt={`QR พร้อมเพย์ บัญชี ${p.accountName}`}
              width={1080}
              height={1469}
              className="mx-auto mt-4 w-full max-w-[16rem] rounded-2xl"
              sizes="16rem"
            />
          </div>
        </div>

        <div className="mt-8 rounded-3xl bg-band-pink p-5 sm:p-6">
          <p className="flex items-center gap-2 font-bold">
            <ReceiptText className="size-5 text-cherry-dark" aria-hidden /> หลังโอน
          </p>
          <p className="mt-2">{p.slipNote}</p>
          <LineQuoteButton label="ส่งสลิปทาง LINE" className="mt-5" />
        </div>
      </Section>
    </>
  );
}
