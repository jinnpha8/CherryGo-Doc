import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { ServiceExplorer } from "@/components/ServiceExplorer";
import { CtaBanner, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = pageMetadata({
  title: "บริการรับพิมพ์งาน จัดหน้า แปลงไฟล์ ทำสไลด์ และอื่น ๆ",
  description: "งานเอกสาร แปลงไฟล์ งานนักศึกษา PowerPoint Excel กราฟิก Figma เอกสารระบบ IT เว็บไซต์และโปรแกรม พร้อมราคาเริ่มต้น",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        band="blue"
        eyebrow="Services"
        title="บริการทั้งหมด"
        lead="ค้นหาหรือเลือกหมวดที่ต้องการ ราคาที่แสดงเป็นราคาเริ่มต้น งานที่ไม่อยู่ในรายการก็ทักมาถามได้"
      />
      <Section className="py-10 sm:py-14">
        <Suspense fallback={<p className="text-muted">กำลังโหลด…</p>}>
          <ServiceExplorer />
        </Suspense>
      </Section>
      <CtaBanner band="yellow" />
    </>
  );
}
