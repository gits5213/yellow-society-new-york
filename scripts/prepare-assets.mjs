import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const originals = path.join(root, "migration/originals");

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

function publicUrl(rel) {
  return `/${rel.split(path.sep).join("/")}`;
}

const imageExt = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const results = [];

for (const file of walk(originals)) {
  const rel = path.relative(originals, file);
  const ext = path.extname(file).toLowerCase();

  if (imageExt.has(ext)) {
    const destRel = rel.replace(new RegExp(`${ext}$`, "i"), ".webp");
    const dest = path.join(root, "public/images", destRel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    const lower = rel.toLowerCase();
    const wide =
      lower.includes("poster") ||
      lower.includes("banner") ||
      lower.includes("for-presentation") ||
      lower.includes("collage") ||
      lower.includes("page-banner");
    const logo = lower.includes("logo");
    const width = logo ? 720 : wide ? 2000 : lower.includes("memory") ? 1400 : 1200;
    const quality = logo ? 90 : 76;
    let meta;
    try {
      await sharp(file)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality })
        .toFile(dest);
      meta = await sharp(dest).metadata();
    } catch (error) {
      console.warn(
        `Skipping unsupported image ${rel}: ${error instanceof Error ? error.message : error}`,
      );
      continue;
    }
    results.push({
      source: `migration/originals/${rel}`,
      publicPath: publicUrl(path.join("images", destRel)),
      width: meta.width,
      height: meta.height,
      bytes: fs.statSync(dest).size,
    });
    continue;
  }

  if (ext === ".pdf" || ext === ".mp4") {
    const header = fs.readFileSync(file).subarray(0, 8).toString("utf8");
    if (ext === ".pdf" && !header.startsWith("%PDF")) {
      const stale = path.join(root, "public", rel);
      if (fs.existsSync(stale)) fs.unlinkSync(stale);
      console.warn(`Skipping non-PDF ${rel}`);
      continue;
    }
    const dest = path.join(root, "public", rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(file, dest);
    results.push({
      source: `migration/originals/${rel}`,
      publicPath: publicUrl(rel),
      bytes: fs.statSync(dest).size,
      copied: true,
    });
  }
}

const logo = path.join(originals, "branding/logo-transparent-round.png");
await sharp(logo)
  .resize(256, 256, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(path.join(root, "src/app/icon.png"));

fs.mkdirSync(path.join(root, "migration"), { recursive: true });
fs.writeFileSync(
  path.join(root, "migration/optimized-assets.json"),
  `${JSON.stringify(results, null, 2)}\n`,
);
console.log(`Prepared ${results.length} public assets`);
