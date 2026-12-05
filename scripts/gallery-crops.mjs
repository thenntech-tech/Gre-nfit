// Cuts the gallery's detail shots from the product photos.
// Each crop matches the shape of its gallery tile (see content/gallery.ts).
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const dir = "public/images/gallery";
mkdirSync(dir, { recursive: true });

const crops = [
  // green loop-handle bag with its printed ECOBAG mark, 2:3
  // three thermal rolls lying down, showing the cores, 1:1
  { name: "roll-cores-detail", from: "public/images/products/thermal-rolls.jpg", box: [568, 540, 400, 400], out: [1000, 1000] },
  // D-cut, loop-handle and tote bags in the showroom scene, 1:1
  { name: "showroom-bags-detail", from: "public/images/factory-hero.jpg", box: [478, 228, 384, 384], out: [1000, 1000] },
  // stacked plates, clamshell and bowls, close up, 2:1
  // whole bagasse collection, 4:3
  { name: "tableware-collection", from: "public/images/products/bagasse-tableware.jpg", pad: 60, box: [0, 79, 1144, 858], out: [1600, 1200] },
];

for (const c of crops) {
  const [left, top, width, height] = c.box;
  const base = c.pad ? await sharp(c.from).extend({ left: c.pad, right: c.pad, extendWith: "copy" }).toBuffer() : c.from;
  await sharp(base)
    .extract({ left, top, width, height })
    .resize(c.out[0], c.out[1], { fit: "cover", kernel: "lanczos3" })
    .sharpen({ sigma: 0.6 })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(`${dir}/${c.name}.jpg`);
}
console.log(`cut ${crops.length} gallery photos`);
