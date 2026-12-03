import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { categoryStartPrice, formatPrice } from "@/config/pricing";
import { serviceGroups } from "@/config/service-details";
import type { ServiceCategory } from "@/config/services";
import { facebookContact, siteConfig } from "@/config/site";
import { icons } from "@/lib/icons";
import { tones } from "@/lib/tones";

export function ServiceDetails({ category, items }: { category: ServiceCategory; items: string[] }) {
  const Icon = icons[category.icon];
  const tone = tones[category.tone];
  const startPrice = categoryStartPrice(category.id);
  let offset = 0;
  const groups = (serviceGroups[category.id] ?? []).map((group) => {
    const groupItems = category.items.slice(offset, offset + group.count).filter((item) => items.includes(item));
    offset += group.count;
    return { ...group, items: groupItems };
  }).filter((group) => group.items.length > 0);
  const extraItems = category.items.slice(offset).filter((item) => items.includes(item));
  if (extraItems.length) groups.push({ count: extraItems.length, title: "งานเพิ่มเติม", description: "", items: extraItems });

  return (
    <article className="mt-5 overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper">
      <div className="grid items-center gap-6 bg-cream p-6 md:grid-cols-[1.25fr_1fr] md:p-9">
        <div>
          <span className={`inline-flex size-11 items-center justify-center rounded-xl ${tone.chip}`}>
            <Icon className="size-5" aria-hidden />
          </span>
          <h2 className="mt-3 text-2xl font-bold md:text-3xl">{category.name}</h2>
          <p className="mt-2 max-w-prose leading-relaxed text-muted">{category.summary}</p>
          <p className="mt-3 font-semibold">{startPrice !== null && "เริ่มต้น "}{formatPrice(startPrice)}</p>
          <a
            href={siteConfig.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-cherry-dark px-5 py-2 font-semibold text-white hover:bg-ink"
          >
            <MessageCircle className="size-5" aria-hidden />
            ถามเจ้าหน้าที่ทาง LINE
          </a>
        </div>
        <Image
          src="/cherrygo-service-desk.webp"
          alt=""
          width={768}
          height={512}
          className="h-auto w-full max-w-sm justify-self-center rounded-2xl"
        />
      </div>

      <div className="p-6 md:p-9">
        <h3 className="text-xl font-bold">ช่วยทำอะไรได้บ้าง</h3>
        <div className="mt-5 grid gap-x-8 gap-y-6 md:grid-cols-2">
          {groups.map((group) => (
            <section key={group.title} className="border-t border-line pt-4">
              <h4 className="text-lg font-semibold">{group.title}</h4>
              {group.description && <p className="mt-1 leading-relaxed text-muted">{group.description}</p>}
              <ul className="mt-3 list-disc space-y-1 ps-5 marker:text-cherry">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          ))}
        </div>
        <div className="mt-8 border-t border-line pt-5">
          <p className="leading-relaxed">ส่งไฟล์ตัวอย่าง รายละเอียดงาน และกำหนดส่งให้เจ้าหน้าที่ประเมินราคาฟรีก่อนเริ่มงาน</p>
          {facebookContact && (
            <a href={facebookContact.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center font-semibold text-cherry-dark underline underline-offset-4">
              ถามเจ้าหน้าที่ทาง Facebook
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
