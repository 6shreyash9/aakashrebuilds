import sharp from "sharp";
import { copyFile } from "node:fs/promises";
for (const side of ["front", "back", "spine"]) {
  const src = `cover-${side}.png.jpeg`;
  await copyFile(src, `public/${side}-full.jpg`);
  await sharp(src)
    .resize({ height: 1500 })
    .webp({ quality: 92 })
    .toFile(`public/${side}.webp`);
}
await sharp("cover-spine.png.jpeg")
  .extract({ left: 44, top: 40, width: 432, height: 432 })
  .resize(192)
  .png()
  .toFile("public/eye.png");
await sharp("cover-front.png.jpeg")
  .resize({ height: 900 })
  .jpeg({ quality: 94 })
  .toFile("public/press.jpg");
const front = await sharp("cover-front.png.jpeg")
  .resize({ height: 630 })
  .png()
  .toBuffer();
await sharp({
  create: { width: 1200, height: 630, channels: 3, background: "#0d0d0d" },
})
  .composite([{ input: front, gravity: "center" }])
  .jpeg({ quality: 95 })
  .toFile("public/social.jpg");
await sharp("cover-spine.png.jpeg")
  .extract({ left: 0, top: 0, width: 520, height: 520 })
  .webp({ quality: 98 })
  .toFile("public/seal.webp");
