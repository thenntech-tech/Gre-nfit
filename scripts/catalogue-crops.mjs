// Cuts one photo per catalogue product from the real product photos.
// Every catalogue card has the same 4:3 photo frame, so every crop is exactly 4:3.
import sharp from "sharp";
import { readdirSync, unlinkSync } from "node:fs";

// Bump VERSION whenever the crops change: new file names make browsers and the
// image optimizer fetch the new photos instead of showing cached old ones.
const VERSION = "v6";
const dir = "public/images/products/catalogue";
for (const f of readdirSync(dir)) unlinkSync(`${dir}/${f}`);

const src = {
  bags: "public/images/products/non-woven-bags.jpg",
  bagasse: "public/images/products/bagasse-tableware.jpg",
  thermal: "public/images/products/thermal-rolls.jpg",
  showcase: "public/images/factory-showcase.jpg",
  scene: "public/images/factory-hero.jpg",
};

const crops = [
  { slug: "loop-handle-shopping-bags", from: "bags", box: [37, 150, 950, 712], out: [1200, 900] },
  { slug: "d-cut-carry-bags", from: "scene", box: [356, 230, 513, 385], out: [1200, 900] },
  { slug: "3-compartment-meal-trays", cutout: trayCutout },
  { slug: "thermal-rolls-57mm", from: "thermal", box: [432, 505, 592, 444], out: [1200, 900] },
  { slug: "3d-box-bags", from: "scene", box: [150, 165, 720, 540], out: [1200, 900] },
  { slug: "bagasse-plates-bowls", from: "bagasse", box: [0, 120, 1024, 768], out: [1200, 900] },
  { slug: "bagasse-clamshell-containers", from: "showcase", box: [65, 205, 905, 679], out: [1200, 900] },
  { slug: "w-cut-grocery-bags", from: "scene", box: [60, 300, 425, 319], out: [1200, 900] },
  { slug: "thermal-rolls-80mm", from: "thermal", pad: 28, box: [0, 100, 1080, 810], out: [1200, 900] },
  { slug: "laminated-gift-bags", from: "scene", box: [480, 225, 507, 380], out: [1200, 900] },
];

// The meal tray sits in front of stacked plates in its only photo, so it is cut
// out along its outline and laid on a clean studio background with a soft shadow.
async function trayCutout(out) {
  const { data, info } = await sharp(src.bagasse).raw().toBuffer({ resolveWithObject: true });
  const W0 = info.width, C = info.channels;
  const CW = 470, CH = 352, ox = 203 - CW / 2, oy = 648 - CH / 2;
  const poly = [[78,589],[361,590],[367,595],[368,615],[362,640],[352,665],[340,678],[333,705],[231,705],[228,686],[220,679],[214,679],[207,686],[204,705],[62,705],[58,676],[33,664],[32,652],[72,592]];
  const svg = `<svg width="${CW}" height="${CH}" xmlns="http://www.w3.org/2000/svg"><polygon fill="#fff" points="${poly.map(([x, y]) => `${x - ox},${y - oy}`).join(" ")}"/></svg>`;
  const mask = await sharp(Buffer.from(svg)).blur(0.5).extractChannel(0).raw().toBuffer();
  const buf = Buffer.alloc(CW * CH * 3);
  for (let y = 0; y < CH; y++) {
    const sy = Math.round(y + oy);
    for (let x = 0; x < CW; x++) {
      const sx = Math.round(x + ox);
      const dx = (x + ox - 200) / 160, dy = (sy - 704) / 6;
      const bg = 248 - 26 * Math.exp(-(dx ** 8) - dy * dy) - 8 * Math.exp(-(dx ** 4) - (dy / 3) ** 2);
      let a = 0, px = [bg, bg, bg];
      if (sx >= 0 && sx < W0) {
        const i = (sy * W0 + sx) * C;
        px = [data[i], data[i + 1], data[i + 2]];
        // keep warm pulp-coloured pixels, drop the grey studio backdrop
        a = (mask[y * CW + x] / 255) * Math.min(1, Math.max(0, (px[0] - px[2] - 5) / 12));
      }
      for (let k = 0; k < 3; k++) buf[(y * CW + x) * 3 + k] = Math.round(px[k] * a + bg * (1 - a));
    }
  }
  await sharp(buf, { raw: { width: CW, height: CH, channels: 3 } })
    .resize(1200, 900, { kernel: "lanczos3" })
    .sharpen({ sigma: 0.8 })
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(out);
}

for (const c of crops) {
  if (c.cutout) {
    await c.cutout(`${dir}/${c.slug}-${VERSION}.jpg`);
    continue;
  }
  const [left, top, width, height] = c.box;
  // `pad` widens the photo by repeating its plain studio background at the sides.
  const base = c.pad
    ? await sharp(src[c.from]).extend({ left: c.pad, right: c.pad, extendWith: "copy" }).toBuffer()
    : src[c.from];
  await sharp(base)
    .extract({ left, top, width, height })
    .resize(c.out[0], c.out[1], { fit: "cover", kernel: "lanczos3" })
    .sharpen({ sigma: 0.6 })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(`${dir}/${c.slug}-${VERSION}.jpg`);
}
console.log(`cut ${crops.length} catalogue photos`);
