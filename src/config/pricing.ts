/**
 * ตารางราคาเริ่มต้น — แหล่งราคาเดียวของทั้งเว็บ
 * (หน้าแรก, หน้าบริการ, หน้ารายละเอียดหมวด, หน้าราคา ดึงจากไฟล์นี้ทั้งหมด)
 *
 * - price: null = "ประเมินราคา"
 * - categoryIds: หมวดที่ราคานี้เกี่ยวข้อง (อยู่ได้หลายหมวด) — ราคาเริ่มต้นของหมวดคำนวณจากที่นี่
 * - popular: true = แสดงในส่วน "บริการยอดนิยม" หน้าแรก
 */

import { serviceCategories } from "./services";

export interface PriceItem {
  label: string;
  price: number | null;
  /** หน่วยต่อท้าย เช่น "/ชั่วโมง" (ไม่บังคับ) */
  unit?: string;
  categoryIds: string[];
  popular?: boolean;
}

export const priceList: PriceItem[] = [
  // จัดการไฟล์
  { label: "แปลงไฟล์ทั่วไป", price: 89, categoryIds: ["files"], popular: true },
  { label: "รวมและแยก PDF", price: 89, categoryIds: ["files"] },
  { label: "จัดการและเซฟไฟล์", price: 89, categoryIds: ["files"] },
  // เอกสาร
  { label: "พิมพ์งาน", price: 150, categoryIds: ["documents"], popular: true },
  { label: "ถอดข้อความจากภาพ", price: 200, categoryIds: ["documents"] },
  { label: "แก้ไขเอกสาร", price: 200, categoryIds: ["documents"] },
  { label: "จัดหน้า Word", price: 250, categoryIds: ["documents"] },
  { label: "ทำสารบัญ", price: 250, categoryIds: ["documents"] },
  { label: "ทำปกรายงาน", price: 250, categoryIds: ["documents", "students"] },
  { label: "จัดทำเอกสารทั่วไป", price: 350, categoryIds: ["documents", "general"] },
  { label: "จัดบรรณานุกรม", price: 450, categoryIds: ["documents", "students"] },
  { label: "จัดรูปเล่มรายงาน", price: 500, categoryIds: ["documents", "students"], popular: true },
  { label: "จัดรูปเล่มวิทยานิพนธ์", price: 1500, categoryIds: ["documents", "students"] },
  // นักเรียน นักศึกษา
  { label: "Mind Map", price: 350, categoryIds: ["students"] },
  { label: "ค้นคว้าและรวบรวมข้อมูล", price: 450, categoryIds: ["students", "general"] },
  { label: "สรุปและจัดระเบียบเนื้อหา", price: 450, categoryIds: ["students"] },
  { label: "สื่อประกอบการเรียน", price: 450, categoryIds: ["students"] },
  { label: "ให้คำปรึกษางานและการใช้โปรแกรม", price: 450, categoryIds: ["students", "computer"] },
  // สไลด์
  { label: "PowerPoint / Canva Presentation", price: 450, categoryIds: ["presentation"], popular: true },
  { label: "ปรับปรุงสไลด์เดิม", price: 450, categoryIds: ["presentation"] },
  { label: "Infographic", price: 650, categoryIds: ["presentation", "design"] },
  { label: "สไลด์ที่ต้องเรียบเรียงเนื้อหา", price: 850, categoryIds: ["presentation"] },
  { label: "สไลด์นำเสนอโครงการ", price: 1200, categoryIds: ["presentation"] },
  // Excel
  { label: "คีย์ข้อมูล", price: 350, categoryIds: ["excel"] },
  { label: "ตาราง Excel ทั่วไป", price: 450, categoryIds: ["excel"], popular: true },
  { label: "Google Sheets", price: 450, categoryIds: ["excel"] },
  { label: "เขียนสูตร Excel", price: 500, categoryIds: ["excel"] },
  { label: "ตารางรายรับรายจ่าย", price: 650, categoryIds: ["excel", "shop"] },
  { label: "ตารางสต๊อกสินค้า", price: 850, categoryIds: ["excel", "shop"] },
  { label: "ตารางคำนวณต้นทุนสินค้า", price: 850, categoryIds: ["excel", "shop"] },
  { label: "ตารางคำนวณกำไรขาดทุน", price: 850, categoryIds: ["excel", "shop"] },
  { label: "ตารางจัดการออเดอร์", price: 850, categoryIds: ["excel", "shop", "online-shop"] },
  // ร้านค้า
  { label: "ออกแบบป้ายราคา", price: 350, categoryIds: ["shop"] },
  { label: "ป้ายโปรโมชั่น", price: 450, categoryIds: ["shop", "online-shop"] },
  { label: "ป้ายหน้าร้าน", price: 650, categoryIds: ["shop"] },
  { label: "เมนูอาหาร", price: 650, categoryIds: ["shop"], popular: true },
  { label: "เมนูเครื่องดื่ม", price: 650, categoryIds: ["shop"] },
  { label: "แคตตาล็อกสินค้า", price: 950, categoryIds: ["shop", "online-shop"] },
  // ขายของออนไลน์
  { label: "ลบพื้นหลังและปรับภาพ", price: 150, categoryIds: ["online-shop", "design"] },
  { label: "ภาพสินค้า", price: 350, categoryIds: ["online-shop"], popular: true },
  { label: "เขียนรายละเอียดสินค้า", price: 350, categoryIds: ["online-shop"] },
  { label: "จัดทำรายการสินค้า", price: 450, categoryIds: ["online-shop", "shop"] },
  { label: "ภาพสำหรับ Social Media", price: 450, categoryIds: ["online-shop", "design"] },
  // ออกแบบ
  { label: "นามบัตร", price: 450, categoryIds: ["design"] },
  { label: "การ์ดเชิญ", price: 450, categoryIds: ["design"] },
  { label: "เกียรติบัตร", price: 450, categoryIds: ["design"] },
  { label: "โปสเตอร์", price: 550, categoryIds: ["design"] },
  { label: "แบนเนอร์", price: 550, categoryIds: ["design"] },
  { label: "Resume / CV", price: 650, categoryIds: ["design"], popular: true },
  { label: "Portfolio", price: 1200, categoryIds: ["design"] },
  // คอมพิวเตอร์และ IT
  { label: "Google Forms", price: 450, categoryIds: ["computer", "shop"] },
  { label: "Flowchart", price: 550, categoryIds: ["computer"] },
  { label: "ER Diagram", price: 750, categoryIds: ["computer"] },
  { label: "Use Case Diagram", price: 750, categoryIds: ["computer"] },
  { label: "UI Flow / User Flow", price: 950, categoryIds: ["computer"] },
  { label: "Figma / Wireframe", price: 950, categoryIds: ["computer"] },
  { label: "Test Case", price: 950, categoryIds: ["computer"] },
  { label: "ตรวจและแก้ไขโค้ด", price: 950, categoryIds: ["computer"] },
  { label: "ออกแบบหน้าจอ UI", price: 1200, categoryIds: ["computer"] },
  { label: "เว็บไซต์แนะนำตัว", price: 3500, categoryIds: ["computer"] },
  { label: "เว็บไซต์ร้านค้าเบื้องต้น", price: 4500, categoryIds: ["computer", "shop"] },
  // ทั่วไป
  { label: "วางแผนการเดินทาง", price: 450, categoryIds: ["general"] },
  { label: "งานอื่น ๆ", price: null, categoryIds: ["general"] },
];

export const pricingNote =
  "ราคาที่แสดงเป็นราคาเริ่มต้น ไม่ใช่ราคาเหมาจ่ายสำหรับงานทุกขนาด ราคาจริงประเมินจากจำนวนหน้า จำนวนรายการ ความยาก และกำหนดส่ง";

export const pricingConditions = [
  "ราคาขึ้นอยู่กับจำนวนหน้า จำนวนไฟล์ และขอบเขตงาน",
  "งานที่ต้องค้นคว้าหรือสร้างเนื้อหาเพิ่มเติมจะประเมินแยก",
  "แจ้งจำนวนครั้งในการแก้ไขก่อนเริ่มงาน การแก้ไขนอกเหนือขอบเขตจะประเมินราคาเพิ่ม",
  "แจ้งราคาและกำหนดส่งให้ชัดเจนก่อนชำระเงินทุกครั้ง",
];

export const rushFees = [
  { within: "ภายใน 24 ชั่วโมง", extra: "+30%" },
  { within: "ภายใน 12 ชั่วโมง", extra: "+50%" },
  { within: "ภายใน 3 ชั่วโมง", extra: "+100%" },
];
export const rushNote = "รับงานเร่งตามความพร้อมและคิวงานของทีม";

export function formatPrice(price: number | null, unit?: string) {
  if (price === null) return "ประเมินราคา";
  return `${price.toLocaleString("th-TH")} บาท${unit ?? ""}`;
}

export function pricesForCategory(categoryId: string) {
  return priceList.filter((p) => p.categoryIds.includes(categoryId));
}

/** Starting price of a category = the lowest priced item linked to it (null if none). */
export function categoryStartPrice(categoryId: string): number | null {
  const prices = pricesForCategory(categoryId)
    .map((p) => p.price)
    .filter((p): p is number => p !== null);
  return prices.length ? Math.min(...prices) : null;
}

export const popularPrices = priceList.filter((p) => p.popular);

export const lowestStartPrice = Math.min(...priceList.filter((p) => p.price !== null).map((p) => p.price as number));

// Dev-time guard: every price must point at a real category.
if (process.env.NODE_ENV !== "production") {
  const ids = new Set(serviceCategories.map((c) => c.id));
  for (const p of priceList) for (const id of p.categoryIds) if (!ids.has(id)) console.warn(`[pricing] unknown category "${id}" on "${p.label}"`);
}
