"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ImageOff, Images, MessageCircle, X, ZoomIn } from "lucide-react";
import { portfolio, portfolioCategories, type PortfolioItem } from "@/config/content";
import { siteConfig } from "@/config/site";

/** Portfolio cards with category filter and a multi-image viewer. Shows an empty state when there is no real work yet. */
export function PortfolioGallery({ limit }: { limit?: number }) {
  const [filter, setFilter] = useState<string>("ทั้งหมด");
  const [open, setOpen] = useState<{ item: PortfolioItem; index: number } | null>(null);

  if (portfolio.length === 0) return <PortfolioEmpty />;

  const usedCategories = portfolioCategories.filter((c) => portfolio.some((p) => p.category === c));
  const list = portfolio.filter((p) => filter === "ทั้งหมด" || p.category === filter).slice(0, limit);

  return (
    <>
      {!limit && usedCategories.length > 1 && (
        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="กรองตามประเภทงาน">
          {["ทั้งหมด", ...usedCategories].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`min-h-10 rounded-full px-4 text-sm ring-1 ${filter === c ? "bg-ink text-white ring-ink" : "bg-paper ring-line"}`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((item) => (
          <li key={item.id} data-reveal className="flex flex-col overflow-hidden rounded-3xl bg-paper ring-2 ring-ink/80">
            <button type="button" onClick={() => setOpen({ item, index: 0 })} className="group relative aspect-[4/3] bg-cream" aria-label={`ดูภาพ ${item.title}`}>
              {item.images[0] && (
                <Image src={item.images[0].src} alt={item.images[0].alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
              )}
              <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-paper/95 px-2.5 py-1 text-sm">
                {item.images.length > 1 ? <Images className="size-4" aria-hidden /> : <ZoomIn className="size-4" aria-hidden />}
                {item.images.length > 1 ? `${item.images.length} ภาพ` : "ขยาย"}
              </span>
            </button>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-sm font-semibold text-cherry-dark">{item.category}</p>
              <h3 className="mt-1 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-ink/80">{item.description}</p>
              <dl className="mt-3 grid gap-1 text-sm">
                <div className="flex gap-2">
                  <dt className="shrink-0 text-muted">ขอบเขตงาน:</dt>
                  <dd>{item.scope}</dd>
                </div>
              </dl>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {item.tools.map((t) => (
                  <li key={t} className="rounded-full bg-cream px-2.5 py-0.5 text-sm ring-1 ring-line">
                    {t}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setOpen({ item, index: 0 })}
                className="mt-auto self-start pt-4 font-semibold text-cherry-dark underline-offset-4 hover:underline"
              >
                ดูรายละเอียด →
              </button>
            </div>
          </li>
        ))}
      </ul>

      {open && <Lightbox item={open.item} start={open.index} onClose={() => setOpen(null)} />}
    </>
  );
}

function Lightbox({ item, start, onClose }: { item: PortfolioItem; start: number; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(start);
  const n = item.images.length;
  const go = useCallback((d: number) => setI((x) => (x + d + n) % n), [n]);

  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const img = item.images[i];
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      aria-label={item.title}
      className="m-auto w-[min(64rem,94vw)] rounded-3xl bg-paper p-0 backdrop:bg-ink/70"
    >
      <div className="flex items-center justify-between gap-3 p-4">
        <p className="font-bold">
          {item.title} {n > 1 && <span className="font-normal text-muted">({i + 1}/{n})</span>}
        </p>
        <button type="button" onClick={() => ref.current?.close()} className="inline-flex size-10 items-center justify-center rounded-full bg-cream" aria-label="ปิด">
          <X className="size-5" />
        </button>
      </div>
      <div className="relative bg-cream">
        {img && <Image src={img.src} alt={img.alt} width={img.width} height={img.height} className="mx-auto max-h-[70vh] w-auto object-contain" sizes="94vw" />}
        {n > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} className="absolute left-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-paper shadow" aria-label="ภาพก่อนหน้า">
              <ChevronLeft className="size-6" />
            </button>
            <button type="button" onClick={() => go(1)} className="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-paper shadow" aria-label="ภาพถัดไป">
              <ChevronRight className="size-6" />
            </button>
          </>
        )}
      </div>
      <p className="p-4 text-ink/80">{item.description}</p>
    </dialog>
  );
}

function PortfolioEmpty() {
  return (
    <div data-reveal className="flex flex-col items-center rounded-3xl bg-paper px-6 py-10 text-center ring-2 ring-dashed ring-ink/30">
      <span className="inline-flex size-16 items-center justify-center rounded-full bg-band-lavender">
        <ImageOff className="size-7 text-lavender-ink" aria-hidden />
      </span>
      <p className="mt-4 text-xl font-bold">กำลังรวบรวมผลงานจริงมาให้ชม</p>
      <p className="mt-2 max-w-md text-ink/80">
        เราแสดงเฉพาะผลงานจริงที่ได้รับอนุญาตจากเจ้าของงานเท่านั้น ระหว่างนี้ทักมาขอดูตัวอย่างงานที่ใกล้เคียงกับงานของคุณได้เลยค่ะ
      </p>
      <a
        href={siteConfig.lineUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-cherry-dark px-6 font-semibold text-white"
      >
        <MessageCircle className="size-5" aria-hidden />
        ขอดูตัวอย่างงานทาง LINE
      </a>
    </div>
  );
}
