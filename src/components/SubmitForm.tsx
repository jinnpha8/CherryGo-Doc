"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { Check, CircleAlert, Copy, Info, Loader2, Paperclip, Trash2, TriangleAlert, Unplug } from "lucide-react";
import { activeContacts, siteConfig } from "@/config/site";
import { serviceCategories } from "@/config/services";
import { isSubmitConfigured, submissionToText, submitJob, type SubmitResult } from "@/lib/submit";
import type { JobSubmission } from "@/types/order";
import { ContactIcon, contactTone } from "./ContactIcon";

const field =
  "w-full rounded-xl border border-line bg-paper px-4 py-3 outline-none transition-colors placeholder:text-muted/70 focus:border-cherry aria-[invalid=true]:border-cherry";
const labelCls = "mb-1.5 block text-sm font-medium";

type Errors = Partial<Record<"name" | "contactValue" | "categoryId" | "details" | "files", string>>;

export function SubmitForm() {
  const params = useSearchParams();
  const initialType = serviceCategories.some((c) => c.id === params.get("type")) ? params.get("type")! : "";
  const configured = isSubmitConfigured();
  const maxBytes = siteConfig.maxUploadMb * 1024 * 1024;

  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [summary, setSummary] = useState("");
  const [copied, setCopied] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const incoming = Array.from(list);
    const tooBig = incoming.filter((f) => f.size > maxBytes);
    setFiles((prev) => [...prev, ...incoming.filter((f) => f.size <= maxBytes)]);
    setErrors((e) => ({
      ...e,
      files: tooBig.length ? `ไฟล์ใหญ่เกิน ${siteConfig.maxUploadMb} MB: ${tooBig.map((f) => f.name).join(", ")} — ส่งเป็นลิงก์ Google Drive แทนได้` : undefined,
    }));
    if (fileInput.current) fileInput.current.value = "";
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();

    const data: JobSubmission = {
      name: get("name"),
      contactChannel: get("contactChannel"),
      contactValue: get("contactValue"),
      categoryId: get("categoryId"),
      details: get("details"),
      budget: get("budget") || undefined,
      deadline: get("deadline") || undefined,
      notes: get("notes") || undefined,
      files,
    };

    const next: Errors = {};
    if (!data.name) next.name = "กรุณากรอกชื่อหรือชื่อเล่น";
    if (!data.contactValue) next.contactValue = "กรุณากรอกช่องทางติดต่อกลับ";
    if (!data.categoryId) next.categoryId = "กรุณาเลือกประเภทงาน";
    if (data.details.length < 10) next.details = "เล่ารายละเอียดงานสักนิด (อย่างน้อย 10 ตัวอักษร)";
    setErrors(next);
    if (Object.values(next).some(Boolean)) {
      const first = Object.keys(next)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }

    const categoryName = serviceCategories.find((c) => c.id === data.categoryId)?.name ?? data.categoryId;
    setSummary(submissionToText(data, categoryName));
    setCopied(false);
    setPending(true);
    const res = await submitJob(data);
    setPending(false);
    setResult(res);
    requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="grid gap-6">
      {!configured && (
        <div role="status" className="flex gap-3 rounded-2xl bg-lemon-soft px-4 py-3 text-sm text-lemon-ink">
          <Unplug className="mt-0.5 size-4 shrink-0" aria-hidden />
          <p>
            <strong className="font-semibold">ระบบรับฟอร์มออนไลน์ยังไม่เปิดใช้งาน</strong> — ข้อมูลและไฟล์ในฟอร์มนี้จะ
            <u>ยังไม่ถูกส่ง</u>ไปที่ไหน กรอกแล้วกด “สร้างข้อความ” เพื่อคัดลอกไปส่งทาง LINE หรือช่องทางอื่นแทน
          </p>
        </div>
      )}

      <form noValidate onSubmit={onSubmit} className="grid gap-5 rounded-[var(--radius-card)] bg-paper p-5 ring-1 ring-line sm:p-7">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="f-name" className={labelCls}>
              ชื่อหรือชื่อเล่น <span className="text-cherry">*</span>
            </label>
            <input id="f-name" name="name" autoComplete="nickname" className={field} aria-invalid={!!errors.name} aria-describedby="e-name" />
            <ErrorText id="e-name" msg={errors.name} />
          </div>

          <div>
            <label htmlFor="f-contactValue" className={labelCls}>
              ช่องทางติดต่อกลับ <span className="text-cherry">*</span>
            </label>
            <div className="flex gap-2">
              <select name="contactChannel" aria-label="ประเภทช่องทางติดต่อ" className="w-[7.5rem] shrink-0 rounded-xl border border-line bg-paper px-3 py-3 outline-none focus:border-cherry" defaultValue="LINE">
                {["LINE", "X (Twitter)", "Facebook", "Email", "โทรศัพท์"].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <input
                id="f-contactValue"
                name="contactValue"
                placeholder="ID / ลิงก์ / อีเมล"
                className={`${field} min-w-0`}
                aria-invalid={!!errors.contactValue}
                aria-describedby="e-contactValue"
              />
            </div>
            <ErrorText id="e-contactValue" msg={errors.contactValue} />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="f-categoryId" className={labelCls}>
              ประเภทงาน <span className="text-cherry">*</span>
            </label>
            <select
              id="f-categoryId"
              name="categoryId"
              defaultValue={initialType}
              className={field}
              aria-invalid={!!errors.categoryId}
              aria-describedby="e-categoryId"
            >
              <option value="" disabled>
                เลือกหมวดงาน
              </option>
              {serviceCategories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <ErrorText id="e-categoryId" msg={errors.categoryId} />
          </div>
          <div>
            <label htmlFor="f-budget" className={labelCls}>
              งบประมาณ <span className="font-normal text-muted">(ถ้ามี)</span>
            </label>
            <input id="f-budget" name="budget" inputMode="numeric" placeholder="เช่น 100–200 บาท" className={field} />
          </div>
        </div>

        <div>
          <label htmlFor="f-details" className={labelCls}>
            รายละเอียดงาน <span className="text-cherry">*</span>
          </label>
          <textarea
            id="f-details"
            name="details"
            rows={5}
            placeholder="เช่น จัดหน้ารายงาน 25 หน้า ทำสารบัญอัตโนมัติ เลขหน้า และอ้างอิงแบบ APA"
            className={field}
            aria-invalid={!!errors.details}
            aria-describedby="e-details"
          />
          <ErrorText id="e-details" msg={errors.details} />
        </div>

        <div>
          <label htmlFor="f-deadline" className={labelCls}>
            วันและเวลาที่ต้องการรับงาน
          </label>
          <input id="f-deadline" name="deadline" type="datetime-local" className={`${field} sm:max-w-xs`} />
        </div>

        <div>
          <span className={labelCls} id="l-files">
            แนบไฟล์ตัวอย่าง <span className="font-normal text-muted">(ไม่เกิน {siteConfig.maxUploadMb} MB ต่อไฟล์)</span>
          </span>
          <label
            htmlFor="f-files"
            className="flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-line bg-cream/50 px-4 py-6 text-center hover:border-cherry/40"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              addFiles(e.dataTransfer.files);
            }}
          >
            <Paperclip className="size-5 text-muted" aria-hidden />
            <span className="text-sm">แตะเพื่อเลือกไฟล์ หรือลากไฟล์มาวาง</span>
            <span className="text-xs text-muted">Word, PDF, Excel, PowerPoint, รูปภาพ, zip</span>
          </label>
          <input
            ref={fileInput}
            id="f-files"
            type="file"
            multiple
            className="sr-only"
            aria-labelledby="l-files"
            aria-describedby="e-files"
            onChange={(e) => addFiles(e.target.files)}
          />
          <ErrorText id="e-files" msg={errors.files} />
          {files.length > 0 && (
            <ul className="mt-3 grid gap-2">
              {files.map((f, i) => (
                <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-3 rounded-xl bg-cream px-3 py-2 text-sm">
                  <span className="min-w-0 truncate">{f.name}</span>
                  <span className="flex shrink-0 items-center gap-2 text-xs text-muted">
                    {(f.size / 1024 / 1024).toFixed(1)} MB
                    <button
                      type="button"
                      onClick={() => setFiles((prev) => prev.filter((_, j) => j !== i))}
                      className="inline-flex size-7 items-center justify-center rounded-full hover:bg-paper"
                      aria-label={`ลบไฟล์ ${f.name}`}
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          )}
          {!configured && files.length > 0 && (
            <p className="mt-2 flex gap-1.5 text-xs text-lemon-ink">
              <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />
              ไฟล์ยังอยู่ในเครื่องของคุณเท่านั้น ยังไม่ได้อัปโหลด — กรุณาแนบไฟล์อีกครั้งในแชต
            </p>
          )}
        </div>

        <div>
          <label htmlFor="f-notes" className={labelCls}>
            หมายเหตุเพิ่มเติม
          </label>
          <textarea id="f-notes" name="notes" rows={2} className={field} />
        </div>

        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-cherry px-6 py-3.5 font-medium text-white shadow-md shadow-cherry/25 transition-colors hover:bg-cherry-dark disabled:opacity-60"
        >
          {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
          {configured ? (pending ? "กำลังส่ง…" : "ส่งงานประเมินราคา") : "สร้างข้อความสำหรับส่งทางแชต"}
        </button>
        <p className="-mt-2 text-center text-xs text-muted">ประเมินราคาฟรี ยังไม่มีค่าใช้จ่ายจนกว่าจะยืนยันราคา</p>
      </form>

      <div ref={resultRef} aria-live="polite" className="scroll-mt-24">
        {result?.kind === "success" && (
          <div className="flex gap-3 rounded-[var(--radius-card)] bg-mint-soft p-5 text-mint-ink">
            <Check className="mt-0.5 size-5 shrink-0" aria-hidden />
            <div>
              <p className="font-semibold">ส่งรายละเอียดงานเรียบร้อยแล้ว</p>
              <p className="mt-1 text-sm">
                {result.referenceId && <>หมายเลขอ้างอิง: <strong>{result.referenceId}</strong> · </>}
                จะติดต่อกลับเพื่อแจ้งราคา {siteConfig.responseTime}
              </p>
            </div>
          </div>
        )}

        {result?.kind === "error" && (
          <div className="grid gap-4 rounded-[var(--radius-card)] bg-pink-soft p-5 text-pink-ink">
            <div className="flex gap-3">
              <TriangleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
              <div>
                <p className="font-semibold">ส่งไม่สำเร็จ — ข้อมูลยังไม่ถึงเรา</p>
                <p className="mt-1 text-sm">{result.message} ลองกดส่งอีกครั้ง หรือคัดลอกข้อความด้านล่างไปส่งทางแชต</p>
              </div>
            </div>
            <ChatFallback summary={summary} copied={copied} onCopy={copySummary} />
          </div>
        )}

        {result?.kind === "not-configured" && (
          <div className="grid gap-4 rounded-[var(--radius-card)] bg-paper p-5 ring-1 ring-line">
            <div className="flex gap-3">
              <Unplug className="mt-0.5 size-5 shrink-0 text-lemon-ink" aria-hidden />
              <div>
                <p className="font-semibold">ยังไม่ได้ส่ง — ระบบรับฟอร์มออนไลน์ยังไม่เปิดใช้งาน</p>
                <p className="mt-1 text-sm text-muted">
                  ข้อมูลและไฟล์ยังไม่ถูกส่งไปที่ใด คัดลอกข้อความนี้แล้วส่งทางช่องทางด้านล่าง
                  {files.length > 0 && " พร้อมแนบไฟล์ในแชต"}
                </p>
              </div>
            </div>
            <ChatFallback summary={summary} copied={copied} onCopy={copySummary} />
          </div>
        )}
      </div>
    </div>
  );
}

function ErrorText({ id, msg }: { id: string; msg?: string }) {
  return (
    <p id={id} className={`mt-1.5 flex items-center gap-1 text-sm text-cherry-dark ${msg ? "" : "hidden"}`}>
      <CircleAlert className="size-4" aria-hidden />
      {msg}
    </p>
  );
}

function ChatFallback({ summary, copied, onCopy }: { summary: string; copied: boolean; onCopy: () => void }) {
  return (
    <>
      <pre className="max-h-64 overflow-auto whitespace-pre-wrap rounded-xl bg-cream p-4 font-sans text-sm text-ink">{summary}</pre>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-white"
        >
          {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
          {copied ? "คัดลอกแล้ว" : "คัดลอกข้อความ"}
        </button>
        {activeContacts.map((c) => (
          <a
            key={c.id}
            href={c.id === "email" ? `${c.url}?subject=${encodeURIComponent("ขอประเมินราคางาน")}&body=${encodeURIComponent(summary)}` : c.url}
            target={c.id === "email" ? undefined : "_blank"}
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium ${contactTone[c.id]}`}
          >
            <ContactIcon id={c.id} className="size-4" />
            {c.label}
          </a>
        ))}
      </div>
    </>
  );
}
