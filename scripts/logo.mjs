import sharp from "sharp";
const src = "public/images/grenfit-logo-original.jpeg";
const { data, info } = await sharp(src).raw().toBuffer({ resolveWithObject: true });
const px = (x, y) => { const i = (y * info.width + x) * info.channels; return [data[i], data[i+1], data[i+2]]; };
console.log("size", info.width, info.height, "bg", px(800, 300), "green", px(330, 740), "blue", px(1060, 740), "text", px(100,948));
// find bbox of non-bg pixels within wordmark rows
const bg = px(800,300);
const far = (c) => Math.abs(c[0]-bg[0])+Math.abs(c[1]-bg[1])+Math.abs(c[2]-bg[2]) > 60;
let minX=1e9,maxX=0,minY=1e9,maxY=0;
for (let y=500;y<1100;y++) for (let x=20;x<info.width-20;x++) if (far(px(x,y))) {minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);}
console.log("bbox", minX,minY,maxX,maxY);
// wordmark only (exclude tagline): rows up to ~870
let wMaxY=0; for (let y=500;y<900;y++) for (let x=20;x<info.width-20;x++) if (far(px(x,y))) wMaxY=Math.max(wMaxY,y);
const make = async (top, bottom, left, right, out) => {
  const w = right-left, h = bottom-top;
  const buf = Buffer.alloc(w*h*4);
  for (let y=0;y<h;y++) for (let x=0;x<w;x++) {
    const c = px(x+left,y+top); const d = Math.abs(c[0]-bg[0])+Math.abs(c[1]-bg[1])+Math.abs(c[2]-bg[2]);
    const a = Math.max(0, Math.min(255, (d-30)*3));
    const o=(y*w+x)*4; buf[o]=c[0];buf[o+1]=c[1];buf[o+2]=c[2];buf[o+3]=a;
  }
  await sharp(buf,{raw:{width:w,height:h,channels:4}}).png().toFile(out);
};
await make(minY-6, wMaxY+6, 255, 1345, "public/images/grenfit-wordmark.png");
await make(minY-6, maxY+8, minX-8, maxX+8, "public/images/grenfit-lockup.png");
console.log("wordmark rows", minY, wMaxY);
