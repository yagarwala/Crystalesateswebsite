/**
 * One-off optimizer for Affiliated Experience assets.
 * Originals stay in assets-source/experience (not shipped).
 * Outputs WebP + AVIF into public/images/experience and copies brochures.
 *
 * Run: node artifacts/crystal-estates/scripts/optimize-experience-images.mjs
 */
import { copyFile, mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const source = path.join(root, "assets-source/experience");
const outDir = path.join(root, "public/images/experience");
const logoDir = path.join(outDir, "logos");
const brochureDir = path.join(root, "public/brochures");

const manifest = {};

async function ensure() {
  await mkdir(logoDir, { recursive: true });
  await mkdir(brochureDir, { recursive: true });
}

function kb(bytes) {
  return Math.round((bytes / 1024) * 10) / 10;
}

async function encodePair(buffer, destBase, { maxBytes }) {
  let quality = 80;
  let webp = await sharp(buffer).webp({ quality, effort: 5, smartSubsample: true }).toBuffer();
  while (webp.length > maxBytes && quality > 50) {
    quality -= 6;
    webp = await sharp(buffer).webp({ quality, effort: 5, smartSubsample: true }).toBuffer();
  }
  let avifQuality = 50;
  let avif = await sharp(buffer).avif({ quality: avifQuality, effort: 4 }).toBuffer();
  while (avif.length > maxBytes && avifQuality > 32) {
    avifQuality -= 6;
    avif = await sharp(buffer).avif({ quality: avifQuality, effort: 4 }).toBuffer();
  }
  await writeFile(`${destBase}.webp`, webp);
  await writeFile(`${destBase}.avif`, avif);
  const meta = await sharp(webp).metadata();
  return { width: meta.width, height: meta.height, webpBytes: webp.length, avifBytes: avif.length, quality };
}

async function pipelineBuffer(file, { extract, resize, modulate, flatten } = {}) {
  let img = sharp(file, { failOn: "none" }).rotate();
  if (extract) img = img.extract(extract);
  if (resize) img = img.resize({ withoutEnlargement: true, ...resize });
  if (modulate) img = img.modulate(modulate);
  if (flatten) img = img.flatten({ background: flatten });
  return img.toBuffer();
}

function cardBox(width, height) {
  const ratio = 4 / 5;
  if (width / height > ratio) {
    const cropH = height;
    const cropW = Math.round(cropH * ratio);
    const outW = Math.min(800, cropW);
    const outH = Math.round(outW / ratio);
    return { width: outW, height: outH, fit: "cover" };
  }
  const cropW = width;
  const cropH = Math.round(cropW / ratio);
  const outW = Math.min(800, cropW);
  const outH = Math.round(outW / ratio);
  return { width: outW, height: outH, fit: "cover" };
}

async function addImage(key, file, opts) {
  const abs = path.isAbsolute(file) ? file : path.join(source, file);
  const meta = await sharp(abs).metadata();
  const buffer = await pipelineBuffer(abs, opts);
  const processed = await sharp(buffer).metadata();
  const destBase = path.join(opts.dir ?? outDir, key);
  const encoded = await encodePair(buffer, destBase, { maxBytes: opts.maxBytes ?? 380 * 1024 });
  const publicBase = opts.publicBase ?? "/images/experience";
  const entry = {
    src: `${publicBase}/${key}.webp`,
    avif: `${publicBase}/${key}.avif`,
    width: encoded.width,
    height: encoded.height,
    bytes: encoded.webpBytes,
  };

  if (opts.srcSet && encoded.width >= 1200) {
    const smallBuf = await sharp(buffer)
      .resize({ width: 800, withoutEnlargement: true })
      .toBuffer();
    const small = await encodePair(smallBuf, `${destBase}-800`, { maxBytes: opts.maxBytes ?? 220 * 1024 });
    entry.srcSet = `${publicBase}/${key}-800.webp 800w, ${publicBase}/${key}.webp ${encoded.width}w`;
    entry.avifSrcSet = `${publicBase}/${key}-800.avif 800w, ${publicBase}/${key}.avif ${encoded.width}w`;
    entry.small = { width: small.width, height: small.height, bytes: small.webpBytes };
  }

  manifest[key] = entry;
  console.log(
    `${key} ${encoded.width}x${encoded.height} webp ${kb(encoded.webpBytes)}KB avif ${kb(encoded.avifBytes)}KB q${encoded.quality} from ${meta.width}x${meta.height}`,
  );
  if (encoded.webpBytes > (opts.hardCap ?? 400 * 1024)) {
    console.warn(`  OVER CAP ${key}`);
  }
  return processed;
}

async function main() {
  await ensure();

  const sunset = await sharp(path.join(source, "crystal-manor-sunset.jpg")).metadata();
  await addImage("crystal-manor-hero", "crystal-manor-sunset.jpg", {
    resize: { width: 1600, height: 900, fit: "cover", position: "left" },
    maxBytes: 300 * 1024,
    srcSet: true,
    hardCap: 300 * 1024,
  });
  await addImage("crystal-manor-card", "crystal-manor-sunset.jpg", {
    resize: { ...cardBox(sunset.width, sunset.height), position: "left" },
    maxBytes: 150 * 1024,
    hardCap: 150 * 1024,
  });

  await addImage("crystal-manor-brochure-1", "crystal-manor-night-spread.jpg", {
    resize: { width: 1200, fit: "inside" },
    maxBytes: 280 * 1024,
  });
  await addImage("crystal-manor-brochure-2", "crystal-manor-seventh-heaven.jpg", {
    resize: { width: 1200, fit: "inside" },
    maxBytes: 280 * 1024,
  });
  await addImage("crystal-manor-video-poster", "crystal-manor-dusk-street.jpg", {
    resize: { width: 1600, height: 900, fit: "cover", position: "centre" },
    maxBytes: 280 * 1024,
    srcSet: true,
  });

  const summers = await sharp(path.join(source, "summers-orchid-nirvana.jpg")).metadata();
  await addImage("summers-orchid-nirvana-hero", "summers-orchid-nirvana.jpg", {
    resize: { width: 1600, fit: "inside" },
    maxBytes: 280 * 1024,
    srcSet: true,
  });
  await addImage("summers-orchid-nirvana-card", "summers-orchid-nirvana.jpg", {
    resize: { ...cardBox(summers.width, summers.height), position: "centre" },
    maxBytes: 150 * 1024,
    hardCap: 150 * 1024,
  });

  await addImage("divine-serenity-hero", "divine-serenity.jpg", {
    resize: { width: 1600, height: 900, fit: "cover", position: "centre" },
    maxBytes: 300 * 1024,
    srcSet: true,
    hardCap: 300 * 1024,
  });
  const divine = await sharp(path.join(source, "divine-serenity.jpg")).metadata();
  await addImage("divine-serenity-card", "divine-serenity.jpg", {
    resize: { ...cardBox(divine.width, divine.height), position: "centre" },
    maxBytes: 150 * 1024,
    hardCap: 150 * 1024,
  });
  await addImage("divine-serenity-brochure-1", "divine-serenity-brochure-cover.jpg", {
    resize: { width: 1200, fit: "inside" },
    maxBytes: 280 * 1024,
  });

  await addImage("clancy-global-hero", "clancy-5d-bim.jpg", {
    extract: { left: 0, top: 248, width: 2400, height: 1112 },
    resize: { width: 1600, fit: "inside" },
    maxBytes: 300 * 1024,
    srcSet: true,
    hardCap: 300 * 1024,
  });
  await addImage("clancy-global-card", "clancy-5d-bim.jpg", {
    extract: { left: 0, top: 248, width: 2400, height: 1112 },
    resize: { width: 800, height: 1000, fit: "cover", position: "centre" },
    maxBytes: 150 * 1024,
    hardCap: 150 * 1024,
  });

  await addImage("digital-twin", "digital-twin.jpg", {
    resize: { width: 1600, fit: "inside" },
    maxBytes: 180 * 1024,
  });

  await addImage("alt-drx-hero", "alt-drx-home.jpg", {
    extract: { left: 0, top: 248, width: 2400, height: 1144 },
    resize: { width: 1600, fit: "inside" },
    modulate: { saturation: 0.85 },
    maxBytes: 280 * 1024,
    srcSet: true,
  });
  await addImage("alt-drx-card", "alt-drx-home.jpg", {
    // 3:2 window on the logo, headline, and product panel. The old 4:5
    // attention crop left a black band that filled the shorter cards.
    extract: { left: 0, top: 244, width: 1560, height: 1040 },
    resize: { width: 1200, height: 800, fit: "cover", position: "centre" },
    modulate: { saturation: 0.85 },
    maxBytes: 150 * 1024,
    hardCap: 150 * 1024,
  });
  await addImage("alt-drx-listings", "alt-drx-listings.jpg", {
    resize: { width: 1200, fit: "inside" },
    modulate: { saturation: 0.9 },
    maxBytes: 220 * 1024,
  });

  const florida = await sharp(path.join(source, "land-southwest-florida.jpg")).metadata();
  await addImage("land-southwest-florida", "land-southwest-florida.jpg", {
    resize: { width: 1600, fit: "inside" },
    maxBytes: 280 * 1024,
    srcSet: florida.width >= 1200,
  });
  await addImage("land-southwest-florida-card", "land-southwest-florida.jpg", {
    resize: { ...cardBox(florida.width, florida.height), position: "centre" },
    maxBytes: 150 * 1024,
    hardCap: 150 * 1024,
  });

  const chicago = await sharp(path.join(source, "land-chicago.jpg")).metadata();
  await addImage("land-chicago", "land-chicago.jpg", {
    resize: { width: 1600, fit: "inside" },
    maxBytes: 280 * 1024,
  });
  await addImage("land-chicago-card", "land-chicago.jpg", {
    resize: { ...cardBox(chicago.width, chicago.height), position: "centre" },
    maxBytes: 150 * 1024,
    hardCap: 150 * 1024,
  });

  const scMeta = await sharp(path.join(source, "land-upstate-south-carolina.jpg")).metadata();
  const scExtract = { left: 0, top: 0, width: scMeta.width, height: scMeta.height - 52 };
  await addImage("land-upstate-south-carolina", "land-upstate-south-carolina.jpg", {
    extract: scExtract,
    resize: { width: 1600, fit: "inside" },
    maxBytes: 280 * 1024,
  });
  await addImage("land-upstate-south-carolina-card", "land-upstate-south-carolina.jpg", {
    extract: scExtract,
    resize: { ...cardBox(scExtract.width, scExtract.height), position: "centre" },
    maxBytes: 150 * 1024,
    hardCap: 150 * 1024,
  });

  await addImage("summers-site-plan", "extra/summers-orchid-nirvana-site-plan.jpg", {
    resize: { width: 1600, fit: "inside" },
    maxBytes: 320 * 1024,
    srcSet: true,
  });
  await addImage("summers-aerial", "extra/summers-orchid-nirvana-aerial.jpg", {
    resize: { width: 1400, fit: "inside" },
    maxBytes: 260 * 1024,
  });
  await addImage("summers-entrance-aerial", "extra/summers-orchid-nirvana-entrance-aerial.jpg", {
    resize: { width: 1400, fit: "inside" },
    maxBytes: 260 * 1024,
  });
  await addImage("divine-serenity-front", "extra/divine-serenity-front.jpg", {
    resize: { width: 1400, fit: "inside" },
    maxBytes: 280 * 1024,
    srcSet: true,
  });
  await addImage("clancy-mep-hvac", "extra/clancy-mep-hvac.jpg", {
    resize: { width: 1400, fit: "inside" },
    maxBytes: 260 * 1024,
  });
  await addImage("clancy-mep-plumbing", "extra/clancy-mep-plumbing.jpg", {
    resize: { width: 1400, fit: "inside" },
    maxBytes: 260 * 1024,
  });

  const goyal = path.join(source, "logos/goyal-co.png");
  await addImage("goyal-co", goyal, {
    dir: logoDir,
    publicBase: "/images/experience/logos",
    resize: { width: 400, fit: "inside" },
    maxBytes: 40 * 1024,
  });

  const steels = path.join(source, "logos/divine-steels.png");
  const trimmed = await sharp(steels).trim().toBuffer();
  const trimmedMeta = await sharp(trimmed).metadata();
  const steelsBuf = await sharp(trimmed)
    .resize({ width: Math.min(400, trimmedMeta.width), withoutEnlargement: true })
    .toBuffer();
  const steelsOut = await encodePair(steelsBuf, path.join(logoDir, "divine-steels"), { maxBytes: 80 * 1024 });
  manifest["divine-steels"] = {
    src: "/images/experience/logos/divine-steels.webp",
    avif: "/images/experience/logos/divine-steels.avif",
    width: steelsOut.width,
    height: steelsOut.height,
    bytes: steelsOut.webpBytes,
  };
  console.log(`divine-steels ${steelsOut.width}x${steelsOut.height} webp ${kb(steelsOut.webpBytes)}KB`);

  await copyFile(path.join(source, "logos/clancy-global.svg"), path.join(logoDir, "clancy-global.svg"));
  await copyFile(path.join(source, "logos/alt-drx.svg"), path.join(logoDir, "alt-drx.svg"));
  await copyFile(path.join(source, "extra/divine-serenity-wordmark.svg"), path.join(logoDir, "divine-serenity-wordmark.svg"));
  manifest["clancy-global-logo"] = { src: "/images/experience/logos/clancy-global.svg", width: 66, height: 66 };
  manifest["alt-drx-logo"] = { src: "/images/experience/logos/alt-drx.svg", width: 1160, height: 178 };
  manifest["divine-serenity-wordmark"] = { src: "/images/experience/logos/divine-serenity-wordmark.svg", width: 344, height: 78 };

  const brochures = [
    "crystal-manor-brochure.pdf",
    "divine-serenity-brochure.pdf",
    "divine-serenity-floor-plans.pdf",
    "summers-orchid-nirvana-location-flyer.pdf",
  ];
  for (const name of brochures) {
    const from = path.join(source, "brochures", name);
    const to = path.join(brochureDir, name);
    await copyFile(from, to);
    const size = (await stat(to)).size;
    console.log(`brochure ${name} ${(size / (1024 * 1024)).toFixed(1)} MB`);
    manifest[`pdf:${name}`] = { bytes: size };
  }

  const lines = [
    "/* Generated by scripts/optimize-experience-images.mjs. Do not edit by hand. */",
    "export type ExperienceImage = {",
    "  src: string;",
    "  avif?: string;",
    "  width: number;",
    "  height: number;",
    "  srcSet?: string;",
    "  avifSrcSet?: string;",
    "  bytes?: number;",
    "};",
    "",
    `export const EXPERIENCE_IMAGES = ${JSON.stringify(
      Object.fromEntries(Object.entries(manifest).filter(([key]) => !key.startsWith("pdf:"))),
      null,
      2,
    )} as const satisfies Record<string, ExperienceImage>;`,
    "",
    "export type ExperienceImageKey = keyof typeof EXPERIENCE_IMAGES;",
    "",
  ];
  await writeFile(path.join(root, "src/lib/experience-images.ts"), lines.join("\n"));
  console.log("Wrote src/lib/experience-images.ts");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
