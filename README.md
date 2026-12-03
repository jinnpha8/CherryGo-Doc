# CherryGo — Freelance & Student Services

เว็บไซต์รับงานเอกสาร งานนักศึกษา งานคอม และงานดิจิทัล
Next.js 16 · TypeScript · Tailwind CSS 4 · Lucide · ฟอนต์ Anuphan

## เริ่มใช้งาน

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

คัดลอก `.env.example` เป็น `.env.local` แล้วตั้งค่า:

| ตัวแปร | ใช้ทำอะไร |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL จริงของเว็บไซต์ ใช้กับ SEO, sitemap และภาพ Open Graph ตอนแชร์ลิงก์ (ต้องตั้งก่อน deploy) |
| `NEXT_PUBLIC_SUBMIT_ENDPOINT` | ปลายทางรับฟอร์มส่งงาน ถ้าเว้นว่าง ฟอร์มจะแจ้งตรง ๆ ว่ายังไม่ได้ส่ง และสร้างข้อความให้คัดลอกไปส่งทางแชตแทน |

## แก้ไขข้อมูล (ไม่ต้องแตะโค้ดหน้าเว็บ)

| ไฟล์ | เนื้อหา |
| --- | --- |
| `src/config/site.ts` | ชื่อร้าน คำโปรย SEO ช่องทางติดต่อ (LINE / X / Facebook / Email) เวลาตอบกลับ ขนาดไฟล์แนบสูงสุด |
| `src/config/services.ts` | หมวดบริการ รายการงาน ราคาเริ่มต้นของหมวด และสีพาสเทล |
| `src/config/pricing.ts` | ตารางราคาเริ่มต้นและหมายเหตุราคา |
| `src/config/content.ts` | ขั้นตอน How It Works, FAQ และผลงาน Portfolio |

- ช่องทางติดต่อที่ `url` ว่างจะถูกซ่อนอัตโนมัติ
- ผลงานที่ตั้ง `placeholder: true` จะมีป้าย “ตัวอย่างประกอบ” ให้เปลี่ยนเป็นผลงานจริง (ใส่รูปใน `public/` แล้วระบุ `image`)

## ฟอร์มส่งงานและ backend

`src/lib/submit.ts` ส่งฟอร์มเป็น `multipart/form-data` (fields: `name`, `contactChannel`, `contactValue`, `categoryId`, `details`, `budget`, `deadline`, `notes`, `files[]`)
และจะแสดงว่า “ส่งสำเร็จ” **เฉพาะเมื่อเซิร์ฟเวอร์ตอบ 2xx** เท่านั้น ถ้าตอบ JSON `{ "id": "..." }` จะแสดงเป็นหมายเลขอ้างอิง

## เตรียมไว้สำหรับระบบออเดอร์

`src/types/order.ts` มีโครงสร้าง `Order`, `OrderStatus` และป้ายสถานะภาษาไทย
ขั้นตอนใน How It Works ผูกกับ `OrderStatus` แล้ว จึงนำไปใช้เป็นหน้าติดตามสถานะงานได้ต่อ

## Favicon และ SEO

- โลโก้/ฟาวิคอนต้นฉบับอยู่ที่ `scripts/brand-mark.svg` แก้แล้วรัน `node scripts/make-icons.mjs` เพื่อสร้าง `favicon.ico`, `apple-icon.png`, `icon.svg` และไอคอน 192/512 (รวมแบบ maskable) ใหม่ทั้งหมด
- แต่ละหน้ามี title, description, canonical และ Open Graph / X card ของตัวเอง (ตั้งผ่าน `pageMetadata()` ใน `src/lib/seo.ts`)
- ข้อมูล schema.org (ProfessionalService + บริการและราคาเริ่มต้น + WebSite) สร้างอัตโนมัติจาก config
- ก่อน deploy ต้องตั้ง `NEXT_PUBLIC_SITE_URL` เป็นโดเมนจริง และส่ง `https://โดเมน/sitemap.xml` ใน Google Search Console
