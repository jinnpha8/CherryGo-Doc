import Image from "next/image";
import Link from "next/link";
import { Section } from "./ui";

const assurances = [
  { title: "ไม่ต้องกลัวโดนเท", description: "ตกลงรายละเอียดและกำหนดส่งก่อนเริ่มงาน" },
  { title: "ไม่ต้องลุ้นราคา", description: "แจ้งค่าใช้จ่ายก่อนตัดสินใจจ้าง" },
  { title: "ไม่ต้องกลัวข้อมูลหลุด", description: "เคารพความเป็นส่วนตัวของลูกค้า" },
  { title: "ไม่ต้องนั่งกังวล", description: "แจ้งให้ทราบหากมีเหตุที่กระทบกำหนดส่ง" },
  { title: "ไม่ต้องกลัวถามเยอะ", description: "ไม่เข้าใจตรงไหน สอบถามได้เลย" },
  { title: "ไม่ต้องกลัวงานไม่ตรงโจทย์", description: "ตกลงขอบเขตและรูปแบบไฟล์ให้ชัดเจน" },
];

export function BeforeFooter() {
  return (
    <>
      <Section band="white" className="text-ink">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">จ้างแล้วสบายใจไม่ต้องมานั่งลุ้น</h2>
          <p className="mt-3 text-lg text-ink/80">เพราะเราเข้าใจว่าทุกงานมีความสำคัญกับคุณ</p>
        </div>
        <dl className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {assurances.map(({ title, description }) => (
            <div key={title} className="border-t border-cherry/45 pt-4">
              <dt className="text-lg font-semibold">{title}</dt>
              <dd className="mt-1 leading-relaxed text-ink/80">{description}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section band="cream" className="text-ink">
        <div className="mx-auto grid max-w-5xl items-center gap-6 md:grid-cols-2 md:gap-12">
          <div>
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">เรามีทีมผู้เชี่ยวชาญช่วยดูแลงาน</h2>
            <p className="mt-3 max-w-prose text-lg leading-relaxed text-ink/80">
              เราสองคนคุยรายละเอียดกับคุณและดูแลงานเป็นหลัก หากงานต้องใช้ทักษะเฉพาะทาง เราจะให้ผู้เชี่ยวชาญในทีมช่วยตามความเหมาะสม
            </p>
          </div>
          <Image
            src="/team/specialist-team.webp"
            alt="ภาพประกอบผู้เชี่ยวชาญสมทบสามคน"
            width={960}
            height={640}
            sizes="(min-width: 1024px) 480px, (min-width: 768px) 45vw, 90vw"
            className="mx-auto h-auto w-full max-w-md"
          />
        </div>
      </Section>

      <Section band="pink" className="text-center text-ink">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
            ชีวิตมีเรื่องให้เหนื่อยเยอะแล้ว<wbr />เรื่องงาน แบ่งมาให้เราบ้างก็ได้
          </h2>
          <p className="mt-4 text-lg text-ink/80">ไม่ต้องเก่งทุกอย่าง ไม่ต้องทำทุกอย่างด้วยตัวเอง</p>
          <p className="mt-2 text-lg font-semibold">มีพวกเราอยู่อีกสองคนค่ะ ♡</p>
          <Link
            href="/contact"
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-cherry-dark px-6 py-3 font-semibold text-white hover:bg-ink"
          >
            ส่งงานมาคุยกันก่อน <span aria-hidden="true">→</span>
          </Link>
          <p className="mt-3 text-ink/80">สอบถามฟรี ไม่จ้างก็ไม่เป็นไร</p>
        </div>
      </Section>
    </>
  );
}
