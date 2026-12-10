// Generates the default 1200×630 social image as a PNG from an SVG, without native deps.
import { writeFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#f7f5f0"/>
<rect x="64" y="72" width="10" height="486" fill="#8a1538"/>
<text x="100" y="150" font-family="Georgia, 'Times New Roman', serif" font-size="30" letter-spacing="6" fill="#8a1538">TECHNOLOGY · BUSINESS · INNOVATION</text>
<text x="100" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="110" font-weight="700" letter-spacing="-3" fill="#121212">Washington Today</text>
<text x="100" y="400" font-family="Georgia, 'Times New Roman', serif" font-size="38" fill="#3d3a35">Reported from Doha for the world</text>
<line x1="100" y1="520" x2="1136" y2="520" stroke="#d9d5ce" stroke-width="2"/>
<text x="100" y="565" font-family="Helvetica, Arial, sans-serif" font-size="26" fill="#6b6760">washingtontoday.net</text>
</svg>`;
const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
writeFileSync(new URL('../public/images/brand/og-default.png', import.meta.url), png);
console.log('og-default.png written', png.length, 'bytes');
