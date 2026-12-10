// Generates favicon.ico, PNG icons and apple-touch-icon from the brand SVG.
// Run: node scripts/make-icons.mjs
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

const svg = await readFile('public/images/brand/favicon.svg');
const sizes = [16, 32, 48, 180, 192, 512];
const pngs = {};
for (const s of sizes) {
  pngs[s] = await sharp(svg, { density: 384 }).resize(s, s).png().toBuffer();
}
await writeFile('public/icon-192.png', pngs[192]);
await writeFile('public/icon-512.png', pngs[512]);
await writeFile('public/apple-icon.png', pngs[180]);
await writeFile('public/icon-32.png', pngs[32]);

// Minimal ICO container holding 16/32/48 PNG frames.
const frames = [16, 32, 48].map((s) => ({ s, buf: pngs[s] }));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(frames.length, 4);
const dir = Buffer.alloc(16 * frames.length);
let offset = 6 + dir.length;
frames.forEach(({ s, buf }, i) => {
  const o = i * 16;
  dir.writeUInt8(s === 256 ? 0 : s, o); dir.writeUInt8(s === 256 ? 0 : s, o + 1);
  dir.writeUInt8(0, o + 2); dir.writeUInt8(0, o + 3);
  dir.writeUInt16LE(1, o + 4); dir.writeUInt16LE(32, o + 6);
  dir.writeUInt32LE(buf.length, o + 8); dir.writeUInt32LE(offset, o + 12);
  offset += buf.length;
});
await writeFile('public/favicon.ico', Buffer.concat([header, dir, ...frames.map((f) => f.buf)]));
console.log('icons written');
