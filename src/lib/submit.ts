import { siteConfig } from "@/config/site";
import type { JobSubmission } from "@/types/order";

export type SubmitResult =
  | { kind: "not-configured" }
  | { kind: "success"; referenceId?: string }
  | { kind: "error"; message: string };

export const isSubmitConfigured = () => siteConfig.submitEndpoint.trim() !== "";

/**
 * ส่งแบบฟอร์มไปยัง backend เป็น multipart/form-data
 * - ถ้ายังไม่ตั้งค่า endpoint → คืน "not-configured" (ไม่มีอะไรถูกส่ง)
 * - รายงานว่าสำเร็จ "เฉพาะ" เมื่อเซิร์ฟเวอร์ตอบ 2xx เท่านั้น
 *
 * Backend ที่คาดหวัง: รับ fields ตามชื่อด้านล่าง + `files` (หลายไฟล์),
 * ตอบกลับ JSON `{ id?: string }` เมื่อสำเร็จ
 */
export async function submitJob(data: JobSubmission): Promise<SubmitResult> {
  if (!isSubmitConfigured()) return { kind: "not-configured" };

  const body = new FormData();
  body.append("name", data.name);
  body.append("contactChannel", data.contactChannel);
  body.append("contactValue", data.contactValue);
  body.append("categoryId", data.categoryId);
  body.append("details", data.details);
  if (data.budget) body.append("budget", data.budget);
  if (data.deadline) body.append("deadline", data.deadline);
  if (data.notes) body.append("notes", data.notes);
  data.files.forEach((f) => body.append("files", f, f.name));

  try {
    const res = await fetch(siteConfig.submitEndpoint, { method: "POST", body });
    if (!res.ok) {
      return { kind: "error", message: `เซิร์ฟเวอร์ตอบกลับด้วยรหัส ${res.status}` };
    }
    let referenceId: string | undefined;
    try {
      const json = (await res.json()) as { id?: unknown };
      if (typeof json.id === "string") referenceId = json.id;
    } catch {
      /* response without JSON body is still a success */
    }
    return { kind: "success", referenceId };
  } catch {
    return { kind: "error", message: "เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ กรุณาลองใหม่หรือติดต่อทางแชต" };
  }
}

/** ข้อความสรุปงานสำหรับคัดลอกไปส่งทางแชต เมื่อยังไม่มี backend */
export function submissionToText(data: JobSubmission, categoryName: string) {
  const lines = [
    `สวัสดีค่ะ/ครับ ขอประเมินราคางานค่ะ/ครับ`,
    `ชื่อ: ${data.name}`,
    `ติดต่อ: ${data.contactChannel} ${data.contactValue}`,
    `ประเภทงาน: ${categoryName}`,
    `รายละเอียด: ${data.details}`,
    data.budget && `งบประมาณ: ${data.budget}`,
    data.deadline && `ต้องการรับงาน: ${new Date(data.deadline).toLocaleString("th-TH", { dateStyle: "medium", timeStyle: "short" })}`,
    data.files.length > 0 && `ไฟล์แนบ (จะส่งตามในแชต): ${data.files.map((f) => f.name).join(", ")}`,
    data.notes && `หมายเหตุ: ${data.notes}`,
  ];
  return lines.filter(Boolean).join("\n");
}
