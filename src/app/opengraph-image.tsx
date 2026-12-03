import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { lowestStartPrice } from "@/config/pricing";

export const alt = `${siteConfig.name} — ${siteConfig.concept}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const headline = "งานเล็กก็รับ ราคาสบายกระเป๋า";
const sub = "เอกสาร · แปลงไฟล์ · สไลด์ · Excel · กราฟิก · Figma · เขียนโปรแกรม";
const priceText = `เริ่มต้น ${lowestStartPrice} บาท · ส่งไฟล์ประเมินราคาฟรี`;

/** Fetch a Thai-capable TTF subset of Anuphan from Google Fonts (only the glyphs we draw). */
async function loadAnuphan(weight: number, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=Anuphan:wght@${weight}&text=${encodeURIComponent(text)}`)
    ).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!src) return null;
    const res = await fetch(src);
    return res.ok ? res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const allText = `${siteConfig.name}${headline}${sub}${priceText}`;
  const [regular, bold] = await Promise.all([loadAnuphan(400, allText), loadAnuphan(700, allText)]);
  const hasThai = Boolean(regular && bold);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#fffaf3",
          color: "#2d2833",
          fontFamily: hasThai ? "Anuphan" : "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 20, background: "#fde4ea", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 26, height: 26, borderRadius: 13, background: "#e4577a", marginRight: -6 }} />
            <div style={{ width: 26, height: 26, borderRadius: 13, background: "#c63f62", marginTop: 8 }} />
          </div>
          <div style={{ fontSize: 40, fontWeight: 700 }}>{siteConfig.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.2, color: "#e4577a" }}>
            {hasThai ? headline : "Freelance & Student Services"}
          </div>
          <div style={{ fontSize: 32, marginTop: 20, color: "#6f6878" }}>
            {hasThai ? sub : "Documents · Files · Slides · Excel · Design · Figma · Code"}
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {["#fde7ee", "#ddf5ea", "#e0efff", "#ece6ff", "#ffe8da", "#fff4c7"].map((c) => (
            <div key={c} style={{ width: 44, height: 44, borderRadius: 22, background: c }} />
          ))}
          <div style={{ marginLeft: 20, fontSize: 30, display: "flex", alignItems: "center" }}>
            {hasThai ? priceText : `From ${lowestStartPrice} THB · Free quote`}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: hasThai
        ? [
            { name: "Anuphan", data: regular as ArrayBuffer, weight: 400, style: "normal" },
            { name: "Anuphan", data: bold as ArrayBuffer, weight: 700, style: "normal" },
          ]
        : undefined,
    },
  );
}
