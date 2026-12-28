#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for MiBalanza.top
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `mibalanza-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs distinct visual specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/mibalanza-images";
const TOKEN = process.env.MIBALANZA_IMG_TOKEN || "mibalanza-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level countertop editorial framing with crisp foreground focus on the weighing platform",
  "50mm shallow depth-of-field close-up highlighting brushed stainless steel, tempered glass and tactile edges",
  "three-quarter elevated editorial perspective showing the complete weighing setup in realistic context",
  "45-degree diagonal overhead composition on a clean natural stone or oak tabletop",
  "85mm tight commercial still life framing emphasizing calibration weights, steel finish and glass reflections",
  "low-angle architectural tabletop view across an organized modern kitchen or specialty coffee bar",
  "horizontal editorial lifestyle view inside a sunlit minimalist European bathroom or home studio",
  "clean side-profile perspective showing ultra-slim scale housing, platform bevels and anti-slip feet",
  "wide daylight workshop or retail counter composition capturing authentic professional scale ergonomics",
  "angled top-down macro view across precision weighing tray, glass draft shield and brass weights",
];

const LIGHTINGS = [
  "soft diffused morning window daylight grazing tempered glass and brushed stainless steel",
  "warm late-afternoon golden sunbeams casting gentle diagonal shadows across oak and travertine",
  "crisp overcast studio skylight highlighting matte black aluminum and clean glass reflections",
  "warm architectural pendant lighting balanced with cool indirect natural window fill",
  "bright Scandinavian natural skylight showcasing crisp ceramic, porcelain and white marble surfaces",
  "clean neutral editorial softbox illumination with delicate specular highlights on metallic edges",
  "natural daylight inside a bright commercial boutique and modern home workspace",
];

const SETTINGS = [
  "sunlit Scandinavian modern bathroom floor with warm travertine tiles and natural linen towel",
  "minimalist oak wood kitchen countertop with ceramic bowls, fresh sourdough flour and linen cloth",
  "specialty coffee bar counter with matte black pour-over kettle, ceramic V60 dripper and espresso cup",
  "clean modern jewelry and precision metrology workbench with brass calibration weights and glass shield",
  "bright artisanal bakery prep table with wooden proofing basket, dusted flour and steel bowls",
  "organized local gourmet market counter with wooden crates of fresh organic fruit and stainless tray",
  "clean modern e-commerce packing station with kraft cardboard boxes, tape dispenser and steel floor",
  "sunlit bedroom corner next to a hard-shell travel suitcase ready for an international flight",
  "calm warm nursery changing table with soft folded organic cotton blanket and natural birch wood",
  "contemporary white quartz kitchen island with fresh ingredients, olive oil glass bottle and herbs",
];

const PALETTES = [
  "crisp arctic white, tempered glass, warm travertine beige, subtle cobalt blue accent",
  "brushed stainless steel, matte obsidian black, warm oak wood, subtle crimson red accent",
  "matte charcoal aluminum, rich espresso walnut, warm cream ceramic, antique brass",
  "polished chrome, crystal clear glass, warm ochre brass weights, dark slate workbench",
  "warm sandstone, anodized silver, natural kraft brown, deep graphite",
  "soft ivory cotton, pale birch wood, clean medical white, muted sage",
  "deep industrial steel gray, matte black rubber grip, bright daylight silver, warm concrete",
  "satin midnight black, polished steel pan, warm terracotta kitchen tile, soft alabaster",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImages() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

async function compressUnderLimit(inputBuf, outPath) {
  let quality = 80;
  let width = 840;
  let height = 560;
  let buf = await sharp(inputBuf)
    .resize(width, height, { fit: "cover", position: "center" })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (buf.length >= MAX_BYTES && quality > 38) {
    quality -= 6;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (buf.length >= MAX_BYTES) {
    width = 760;
    height = 506;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality: 52, effort: 6 })
      .toBuffer();
  }

  fs.writeFileSync(outPath, buf);
  return { bytes: buf.length, width, height, quality };
}

async function generateOne(item, indexOffset) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size < MAX_BYTES) {
    console.log(`[SKIP] ${item.slug}.webp already exists (${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`);
    return true;
  }

  const existingCount = countExistingImages();
  if (existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(`HARD CAP REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images already exist. Refusing API call.`);
  }

  if (item.type !== "transactional" || !item.requiresImage) {
    throw new Error(`Refusing image generation for non-required item: ${item.slug}`);
  }

  const used = loadUsedPrompts();
  const angle = CAMERA_ANGLES[indexOffset % CAMERA_ANGLES.length];
  const lighting = LIGHTINGS[(indexOffset * 3 + 1) % LIGHTINGS.length];
  const setting = SETTINGS[(indexOffset * 2 + 2) % SETTINGS.length];
  const palette = PALETTES[(indexOffset * 5 + 1) % PALETTES.length];

  const prompt = [
    item.uniqueVisualBrief || `Photorealistic editorial photo of ${item.primaryKeyword}`,
    `Setting: ${setting}`,
    `Lighting: ${lighting}`,
    `Camera angle: ${angle}`,
    `Color palette: ${palette}`,
    "Ultra-realistic commercial product photography of real scales and balances, zero readable text, zero logos, zero watermarks.",
  ].join(". ");

  console.log(`[GEN ${existingCount + 1}/${MAX_TOTAL_IMAGES}] Generating ${item.slug}...`);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-mibalanza-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`API error for ${item.slug}: ${JSON.stringify(data).slice(0, 300)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const comp = await compressUnderLimit(rawBuf, outPath);
  if (comp.bytes >= MAX_BYTES) {
    throw new Error(`Compressed image ${item.slug}.webp still >= 100 KB (${comp.bytes} bytes)`);
  }

  const nextUsed = used.filter((u) => u.slug !== item.slug);
  nextUsed.push({
    slug: item.slug,
    cluster: item.cluster,
    subject: item.uniqueVisualBrief,
    setting,
    lighting,
    cameraAngle: angle,
    palette,
    bytes: comp.bytes,
    dimensions: `${comp.width}x${comp.height}`,
    model: "gpt-image-2.5-flare",
    quality: "low",
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(nextUsed);

  console.log(
    `[OK] ${item.slug}.webp -> ${(comp.bytes / 1024).toFixed(1)} KB (${comp.width}x${comp.height}, q=${comp.quality})`
  );
  return true;
}

async function main() {
  const args = process.argv.slice(2);
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const required = plan.filter((p) => p.type === "transactional" && p.requiresImage);

  if (args.includes("--all-required")) {
    for (let i = 0; i < required.length; i++) {
      await generateOne(required[i], i);
    }
    console.log(`Done. Total WebP images: ${countExistingImages()}/${MAX_TOTAL_IMAGES}`);
    return;
  }

  const slugIdx = args.indexOf("--slug");
  if (slugIdx >= 0 && args[slugIdx + 1]) {
    const slug = args[slugIdx + 1];
    const idx = required.findIndex((p) => p.slug === slug);
    if (idx < 0) {
      throw new Error(`Slug "${slug}" is not in the 20 requiresImage:true transactional list.`);
    }
    await generateOne(required[idx], idx);
    return;
  }

  console.log("Usage: node scripts/generate-image.mjs --slug <slug> | --all-required");
}

main().catch((err) => {
  console.error("IMAGE PIPELINE ERROR:", err.message);
  process.exit(1);
});
