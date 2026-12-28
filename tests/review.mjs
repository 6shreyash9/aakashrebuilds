import sharp from "sharp";
import fs from "node:fs";
for (const phase of fs
  .readdirSync("review", { withFileTypes: true })
  .filter(
    (f) => f.isDirectory() && (!process.argv[2] || f.name === process.argv[2]),
  )) {
  for (const size of ["1440x900", "390x844", "360x760"]) {
    const dir = `review/${phase.name}/${size}`;
    if (!fs.existsSync(dir)) continue;
    const files = fs
      .readdirSync(dir)
      .filter((n) => n.endsWith(".png") && !/^b\d/.test(n))
      .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
    if (!files.length) continue;
    const [width, height] = size.split("x").map(Number);
    const w = width === 1440 ? 480 : 199,
      h = Math.round((height * w) / width);
    const cols = w === 480 ? 3 : Math.min(files.length, 6);
    const imgs = await Promise.all(
      files.map(async (file, i) => ({
        input: await sharp(dir + "/" + file)
          .resize(w, h)
          .png()
          .toBuffer(),
        left: (i % cols) * (w + 6),
        top: Math.floor(i / cols) * (h + 6),
      })),
    );
    await sharp({
      create: {
        width: cols * (w + 6),
        height: Math.ceil(files.length / cols) * (h + 6),
        channels: 3,
        background: "#403833",
      },
    })
      .composite(imgs)
      .jpeg({ quality: 94 })
      .toFile(dir + ".jpg");
  }
}
