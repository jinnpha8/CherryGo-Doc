/**
 * ข้อมูลหลักของเว็บไซต์ — แก้ไขไฟล์นี้เพื่อเปลี่ยนชื่อร้าน ข้อความ และช่องทางติดต่อ
 * Main site settings. Edit this file to change the shop name, copy and contact channels.
 */

export type ContactChannelId = "line" | "x" | "facebook" | "email";

export interface ContactChannel {
  id: ContactChannelId;
  label: string;
  /** ข้อความที่แสดง เช่น @lineid — ปล่อยว่างเพื่อซ่อนช่องทางนี้ */
  handle: string;
  /** ลิงก์ที่เปิดเมื่อกด — ปล่อยว่างเพื่อซ่อนช่องทางนี้ */
  url: string;
  note?: string;
  /** รูป QR ใน /public (ไม่บังคับ) */
  qr?: string;
}

export const siteConfig = {
  name: "CherryGo",
  tagline: "ร้านรับงานออนไลน์สารพัดอย่าง",
  concept: "งานเล็กก็รับ งานเยอะก็ช่วยได้",
  /** สโลแกนท้ายเว็บ */
  brandLine: "Professional Skills. Friendly Prices.",
  brandLineTh: "ความสามารถระดับมืออาชีพ ราคาที่เป็นมิตร",
  description:
    "รับงานสารพัดอย่างออนไลน์ ทั้งงานเอกสาร งานเรียน งานร้านค้า งานขายของออนไลน์ งานออกแบบ และงานคอมพิวเตอร์ ดูแลโดยทีมงานที่มีประสบการณ์จริง ประเมินราคาฟรี ไม่ต้องสมัครสมาชิก",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  locale: "th_TH",
  keywords: [
    "รับพิมพ์งาน",
    "รับจัดรูปเล่ม",
    "แปลง PDF เป็น Word",
    "รับทำ PowerPoint",
    "รับทำ Canva",
    "รับทำตาราง Excel",
    "รับทำเมนูอาหาร",
    "รับทำป้ายราคา",
    "รับทำรูปสินค้า",
    "รับทำ Resume",
    "รับงานนักศึกษา",
    "รับงานออนไลน์",
  ],
  /** ชื่อบัญชี X เช่น "@myshop" ใช้ใน Twitter Card — ปล่อยว่างถ้ายังไม่มี */
  xHandle: "",

  /** ลิงก์หลักสำหรับ "ทักไลน์ประเมินราคา" (ปุ่มหลักทั้งเว็บ) */
  lineUrl: "https://line.me/ti/p/yuL1Jyy9fV",

  /**
   * ช่องทางติดต่อ — เปลี่ยน handle / url เป็นของจริง
   * ถ้าปล่อย url ว่าง ช่องทางนั้นจะไม่แสดงบนเว็บไซต์
   */
  contacts: [
    {
      id: "line",
      label: "LINE",
      handle: "ทักไลน์ประเมินราคา",
      url: "https://line.me/ti/p/yuL1Jyy9fV",
      note: "ตอบไวที่สุด · ประเมินราคาฟรี",
      qr: "/line-qr.png",
    },
    {
      id: "facebook",
      label: "Facebook",
      handle: "Rannilin94",
      url: "https://www.facebook.com/Rannilin94",
    },
    // ยังไม่มีข้อมูล — ใส่ url เมื่อพร้อม แล้วช่องทางจะแสดงเอง
    { id: "x", label: "X (Twitter)", handle: "", url: "" },
    { id: "email", label: "Email", handle: "", url: "" },
  ] satisfies ContactChannel[],

  /**
   * ช่องทางชำระเงิน (แสดงในหน้า /payment)
   * โอนหลังยืนยันราคาแล้วเท่านั้น
   */
  payment: {
    bankName: "คลิกซ์ (Clicx)",
    accountName: "รัญนิลิน สมบัติเจริญ",
    accountNumber: "1107965036",
    promptPayQr: "/promptpay-qr.png",
    slipNote: "โอนเรียบร้อยแล้ว รบกวนส่งสลิปแจ้งโอนชำระเงินกลับมาทาง LINE ได้เลยนะคะ 🙏",
  },

  /** เวลาตอบกลับโดยประมาณ (แสดงในหน้า Contact / Submit) */
  responseTime: "ปกติตอบภายใน 1–3 ชั่วโมง (09:00–22:00 น.)",

  /**
   * ปลายทางรับแบบฟอร์ม "ส่งงานประเมินราคา"
   * ตั้งค่าผ่าน NEXT_PUBLIC_SUBMIT_ENDPOINT — ถ้ายังไม่ได้ตั้ง เว็บจะแจ้งตรง ๆ ว่ายังส่งไม่ได้
   */
  submitEndpoint: process.env.NEXT_PUBLIC_SUBMIT_ENDPOINT || "",

  /** ขนาดไฟล์แนบสูงสุดต่อไฟล์ (MB) */
  maxUploadMb: 20,
};

export const activeContacts = siteConfig.contacts.filter((c) => c.url.trim() !== "");

export const navLinks = [
  { href: "/", label: "หน้าแรก" },
  { href: "/services", label: "บริการ" },
  { href: "/pricing", label: "ราคา" },
  { href: "/portfolio", label: "ผลงาน" },
  { href: "/team", label: "รู้จักเรา" },
  { href: "/how-it-works", label: "ขั้นตอนการจ้าง" },
  { href: "/payment", label: "ชำระเงิน" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "ติดต่อ" },
];

export const policyLinks = [
  { href: "/terms", label: "เงื่อนไขการให้บริการ" },
  { href: "/privacy", label: "นโยบายความเป็นส่วนตัว" },
  { href: "/terms#revisions", label: "เงื่อนไขการแก้ไขงาน" },
  { href: "/terms#payment", label: "เงื่อนไขการชำระเงินและยกเลิกงาน" },
];

export const facebookContact = activeContacts.find(({ id }) => id === "facebook");

export const xContact = siteConfig.contacts.find((c) => c.id === "x" && c.url.trim() !== "");
