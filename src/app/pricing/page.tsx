import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Info } from "lucide-react";
import { formatPrice, priceList, pricingConditions, pricingNote } from "@/config/pricing";
import { getCategory } from "@/config/services";
import { tones } from "@/lib/tones";
import { CtaBanner, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = pageMetadata({
  title: "ราคาเริ่มต้น 89 บาท",
  description: "ราคาเริ่มต้นงานแปลงไฟล์ พิมพ์งาน จัดหน้า PowerPoint Excel กราฟิก Figma เอกสารระบบ และเขียนโปรแกรม",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <>
      <PageHeader
        band="yellow"
        eyebrow="Price List"
        title="ราคาเริ่มต้น"
        lead="ราคาจริงขึ้นอยู่กับรายละเอียดงานและระยะเวลา ส่งไฟล์มาประเมินราคาได้ฟรีก่อนตัดสินใจ"
      />
      <Section className="py-10 sm:py-14">
        <div className="overflow-hidden rounded-[var(--radius-card)] bg-paper ring-1 ring-line">
          <table className="w-full text-left">
            <caption className="sr-only">ตารางราคาเริ่มต้นของแต่ละบริการ</caption>
            <thead className="bg-cream/60 text-sm text-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium sm:px-6">บริการ</th>
                <th scope="col" className="hidden px-4 py-3 font-medium sm:table-cell">หมวด</th>
                <th scope="col" className="px-4 py-3 text-right font-medium sm:px-6">เริ่มต้น</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {priceList.map((p) => {
                const cat = getCategory(p.categoryIds[0]);
                return (
                  <tr key={p.label}>
                    <th scope="row" className="px-4 py-4 font-medium sm:px-6">
                      {p.label}
                      {cat && (
                        <span className={`mt-1 block w-fit rounded-full px-2 py-0.5 text-xs font-normal sm:hidden ${tones[cat.tone].chip}`}>
                          {cat.name}
                        </span>
                      )}
                    </th>
                    <td className="hidden px-4 py-4 sm:table-cell">
                      {cat && (
                        <Link href={`/services?cat=${cat.id}`} className={`rounded-full px-2.5 py-1 text-xs ${tones[cat.tone].chip}`}>
                          {cat.name}
                        </Link>
                      )}
                    </td>
                    <td className="px-4 py-4 text-right sm:px-6">
                      {p.price === null ? (
                        <span className="text-sm text-muted">{formatPrice(null)}</span>
                      ) : (
                        <>
                          <span className="text-lg font-semibold">{p.price}</span> <span className="text-sm text-muted">บาท{p.unit}</span>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <ul className="mt-6 grid gap-2">
          {[pricingNote, ...pricingConditions].map((n) => (
            <li key={n} className="flex gap-2 text-sm text-muted">
              <Info className="mt-0.5 size-4 shrink-0 text-cherry" aria-hidden />
              {n}
            </li>
          ))}
        </ul>
      </Section>
      <CtaBanner band="green" />
    </>
  );
}
