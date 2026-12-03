/**
 * โครงสร้างข้อมูลออเดอร์ — เตรียมไว้สำหรับระบบจัดการออเดอร์และติดตามสถานะงานในอนาคต
 * Order model, prepared for a future order-management / job-tracking backend.
 */

export type OrderStatus =
  | "submitted" // ลูกค้าส่งรายละเอียดงาน
  | "quoted" // แจ้งราคาแล้ว
  | "confirmed" // ลูกค้ายืนยันราคาและกำหนดส่ง
  | "paid" // ชำระเงินแล้ว
  | "in_progress" // กำลังดำเนินการ
  | "delivered" // ส่งไฟล์งานแล้ว
  | "revision" // กำลังแก้ไขตามคำขอ
  | "completed" // ปิดงาน
  | "cancelled";

export const orderStatusLabel: Record<OrderStatus, string> = {
  submitted: "ได้รับรายละเอียดงาน",
  quoted: "แจ้งราคาแล้ว",
  confirmed: "ยืนยันงานแล้ว",
  paid: "ชำระเงินแล้ว",
  in_progress: "กำลังดำเนินการ",
  delivered: "ส่งงานแล้ว",
  revision: "กำลังแก้ไข",
  completed: "เสร็จสมบูรณ์",
  cancelled: "ยกเลิก",
};

/** ข้อมูลที่ลูกค้ากรอกในหน้า Submit Your Work */
export interface JobSubmission {
  name: string;
  contactChannel: string;
  contactValue: string;
  categoryId: string;
  details: string;
  budget?: string;
  deadline?: string; // ISO datetime-local string
  notes?: string;
  files: File[];
}

/** ออเดอร์ฝั่ง backend (ยังไม่ได้ใช้งาน) */
export interface Order {
  id: string;
  createdAt: string;
  updatedAt: string;
  status: OrderStatus;
  submission: Omit<JobSubmission, "files"> & { fileUrls: string[] };
  quotedPrice?: number;
  dueAt?: string;
  history: { status: OrderStatus; at: string; note?: string }[];
}
