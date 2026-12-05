// Cuts one photo per catalogue product from the real product photos.
// Every catalogue card has the same 4:3 photo frame, so every crop is exactly 4:3.
import sharp from "sharp";
import { readdirSync, unlinkSync } from "node:fs";

// Bump VERSION whenever the crops change: new file names make browsers and the
// image optimizer fetch the new photos instead of showing cached old ones.
const VERSION = "v8";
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
  { slug: "3-compartment-meal-trays", from: "bagasse", pad: 60, box: [0, 79, 1144, 858], out: [1200, 900] },
  { slug: "thermal-rolls-57mm", from: "thermal", pad: 100, box: [10, 59, 1204, 903], out: [1200, 900] },
  { slug: "3d-box-bags", from: "scene", box: [150, 165, 720, 540], out: [1200, 900] },
  { slug: "bagasse-plates-bowls", from: "bagasse", box: [0, 120, 1024, 768], out: [1200, 900] },
  { slug: "bagasse-clamshell-containers", from: "showcase", box: [65, 205, 905, 679], out: [1200, 900] },
  { slug: "w-cut-grocery-bags", from: "scene", box: [60, 300, 425, 319], out: [1200, 900] },
  { slug: "thermal-rolls-80mm", from: "thermal", pad: 28, box: [0, 100, 1080, 810], out: [1200, 900] },
  { slug: "laminated-gift-bags", from: "scene", box: [480, 225, 507, 380], out: [1200, 900] },
];


for (const c of crops) {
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
