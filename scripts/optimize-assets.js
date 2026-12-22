const fs = require("node:fs/promises");
const path = require("node:path");
const sharp = require("sharp");

const assets = [
  {
    source: "SVG/motorcycle-helmet.svg",
    output: "motorcycle-helmet.webp",
    width: 436
  },
  {
    source: "SVG/Nashik-ShowRoom.svg",
    output: "Nashik-ShowRoom.webp",
    width: 110
  }
];

async function optimizeEmbeddedImage({ source, output, width }, outputDir) {
  const svg = await fs.readFile(source, "utf8");
  const match = svg.match(/(?:xlink:href|href)="data:image\/png;base64,([^"]+)"/i);

  if (!match) {
    throw new Error(`No embedded PNG image found in ${source}`);
  }

  const pngBuffer = Buffer.from(match[1], "base64");
  const outputPath = path.join(outputDir, output);

  await sharp(pngBuffer)
    .resize({ width, height: width, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82, effort: 5, smartSubsample: true })
    .toFile(outputPath);

  const { size } = await fs.stat(outputPath);
  process.stdout.write(`Optimized ${source} -> ${outputPath} (${Math.round(size / 1024)} KB)\n`);
}

async function main() {
  const outputDir = process.argv[2] || "images";
  await fs.mkdir(outputDir, { recursive: true });
  for (const asset of assets) {
    await optimizeEmbeddedImage(asset, outputDir);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
