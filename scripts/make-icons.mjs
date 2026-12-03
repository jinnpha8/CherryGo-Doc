// Generates favicon.ico, apple-icon.png and PWA icons from scripts/brand-mark.svg.
// Run: node scripts/make-icons.mjs
import sharp from "sharp";
import { readFileSync, writeFileSync, copyFileSync } from "node:fs";

const svg = readFileSync(new URL("./brand-mark.svg", import.meta.url));
const png = (size, opts = {}) => sharp(svg, { density: 72 * (size / 64) * 2 }).resize(size, size).png().toBuffer();

// Full-bleed square (no rounded corners) for iOS & maskable icons — the OS applies its own mask.
const squareSvg = Buffer.from(svg.toString().replace('rx="16"', 'rx="0"'));
// Maskable: shrink artwork into the 80% safe zone on a full background.
const maskableSvg = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#fde4ea"/><g transform="translate(6.4 6.4) scale(0.8)">${svg
    .toString()
    .replace(/<\/?svg[^>]*>/g, "")
    .replace(/<rect[^>]*\/>/, "")}</g></svg>`,
);
const from = (buf, size) => sharp(buf, { density: 72 * (size / 64) * 2 }).resize(size, size).png().toBuffer();

// ICO container holding PNG images (supported by all modern browsers and Windows).
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(images.length, 4);
  const dir = Buffer.alloc(16 * images.length);
  let offset = 6 + dir.length;
  images.forEach(({ size, data }, i) => {
    const o = i * 16;
    dir.writeUInt8(size >= 256 ? 0 : size, o); dir.writeUInt8(size >= 256 ? 0 : size, o + 1);
    dir.writeUInt8(0, o + 2); dir.writeUInt8(0, o + 3);
    dir.writeUInt16LE(1, o + 4); dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(data.length, o + 8); dir.writeUInt32LE(offset, o + 12);
    offset += data.length;
  });
  return Buffer.concat([header, dir, ...images.map((i) => i.data)]);
}

const sizes = [16, 32, 48];
const icoImages = await Promise.all(sizes.map(async (size) => ({ size, data: await png(size) })));
writeFileSync("src/app/favicon.ico", ico(icoImages));
writeFileSync("src/app/apple-icon.png", await from(squareSvg, 180));
writeFileSync("public/icon-192.png", await png(192));
writeFileSync("public/icon-512.png", await png(512));
writeFileSync("public/icon-maskable-512.png", await from(maskableSvg, 512));
copyFileSync(new URL("./brand-mark.svg", import.meta.url), "src/app/icon.svg");
console.log("icons written");
