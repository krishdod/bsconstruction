#!/usr/bin/env node
/** Prepare the fixed image slots used by next/image and the static Pages loader. */
import sharp from "sharp";
import { mkdir, readdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const inputDirectory = join(projectRoot, "raw-images");
const publicDirectory = join(projectRoot, "public");
const widths = [320, 640, 960, 1280, 1600];
const slots = new Map([
  ["hero-bg", "hero-bg.webp"],
  ["project-1", "project-1.webp"],
  ["project-2", "project-2.webp"],
  ["about-1", "about-1.webp"],
  ["about-2", "about-2.webp"],
  ["structural-construction", "imagery/structural-construction.webp"],
  ["concrete-detail", "imagery/concrete-detail.webp"],
  ["warm-interior", "imagery/warm-interior.webp"],
  ["drafting-plans", "imagery/drafting-plans.webp"],
]);
const extensions = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const formats = new Set(["jpeg", "png", "webp"]);

function usage() {
  console.log(`Replace named photos in raw-images/, then run npm run optimize-images.
Accepted slots: ${[...slots.keys()].join(", ")}, brand-logo.
Accepted formats: JPEG, PNG and WebP. Photo widths: ${widths.join(", ")}px.
--check validates all committed source/variant sets without writing files.
--help shows this message. Originals in raw-images/ are never changed.`);
}

async function checkImages() {
  const errors = [];
  for (const [name, sourcePath] of slots) {
    try {
      const source = await sharp(await readFile(join(publicDirectory, sourcePath))).metadata();
      if (source.format !== "webp" || !source.width || !source.height) {
        throw new Error("source is not a valid WebP");
      }
      for (const width of widths) {
        const path = `optimized/${name}-${width}.webp`;
        const variant = await sharp(await readFile(join(publicDirectory, path))).metadata();
        const expectedWidth = Math.min(source.width, width);
        const expectedHeight = Math.round(source.height * expectedWidth / source.width);
        if (variant.format !== "webp" || variant.width !== expectedWidth || Math.abs(variant.height - expectedHeight) > 1) {
          errors.push(`${path}: expected a ${expectedWidth} × ${expectedHeight} WebP without upscaling`);
        }
      }
    } catch (error) {
      errors.push(`${name}: ${error.message}`);
    }
  }
  try {
    const logo = await sharp(await readFile(join(publicDirectory, "brand-logo.webp"))).metadata();
    if (logo.format !== "webp" || !logo.width || !logo.height) errors.push("brand-logo.webp: invalid WebP");
  } catch (error) {
    errors.push(`brand-logo.webp: ${error.message}`);
  }
  if (errors.length) throw new Error(`Image verification failed:\n${errors.join("\n")}`);
  console.log(`Verified ${slots.size} source photos, ${slots.size * widths.length} responsive WebPs and the brand logo.`);
}

async function findInputs() {
  await mkdir(inputDirectory, { recursive: true });
  const entries = await readdir(inputDirectory, { withFileTypes: true });
  const inputs = new Map();
  for (const entry of entries) {
    if (entry.name.startsWith(".") || entry.name.toLowerCase() === "readme.md") continue;
    const extension = extname(entry.name).toLowerCase();
    const name = entry.name.slice(0, -extension.length).toLowerCase();
    if (!entry.isFile() || !extensions.has(extension) || (!slots.has(name) && name !== "brand-logo")) {
      throw new Error(`Unmapped input "${entry.name}". Use one of the named JPEG, PNG or WebP slots listed by --help.`);
    }
    if (inputs.has(name)) throw new Error(`Duplicate slot "${name}". Keep only one input file for each slot.`);
    inputs.set(name, join(inputDirectory, entry.name));
  }
  return inputs;
}

async function optimizeImages() {
  const inputs = await findInputs();
  if (!inputs.size) {
    usage();
    console.log("No photos found. Existing public images were left unchanged.");
    return;
  }

  // Complete validation and encoding before replacing any current asset.
  const outputs = [];
  for (const [name, input] of inputs) {
    const original = await readFile(input);
    const image = sharp(original, { failOn: "error", limitInputPixels: 60_000_000 });
    const metadata = await image.metadata();
    if (!formats.has(metadata.format) || !metadata.width || !metadata.height || (metadata.pages ?? 1) !== 1) {
      throw new Error(`"${name}" must be a still JPEG, PNG or WebP image.`);
    }
    if (name === "brand-logo") {
      outputs.push({ path: "brand-logo.webp", buffer: await image.rotate().resize({ width: 208, height: 312, fit: "inside", withoutEnlargement: true }).webp({ quality: 85, effort: 4 }).toBuffer() });
      continue;
    }
    outputs.push({ path: slots.get(name), buffer: await image.clone().rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 74, effort: 4 }).toBuffer() });
    const variants = await Promise.all(widths.map(async (width) => ({
      path: `optimized/${name}-${width}.webp`,
      buffer: await image.clone().rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 74, effort: 4 }).toBuffer(),
    })));
    outputs.push(...variants);
  }

  for (const { path, buffer } of outputs) {
    const destination = join(publicDirectory, path);
    await mkdir(dirname(destination), { recursive: true });
    const temporary = `${destination}.tmp`;
    await writeFile(temporary, buffer);
    await rename(temporary, destination);
  }
  const size = outputs.reduce((total, output) => total + output.buffer.length, 0);
  console.log(`Prepared ${inputs.size} replacement slot(s), ${outputs.length} files, ${(size / 1024 / 1024).toFixed(2)} MiB. Original uploads are unchanged.`);
  console.log("Next: npm run optimize-images -- --check, then rebuild and preview the site.");
}

const arguments_ = process.argv.slice(2);
try {
  if (arguments_.some((argument) => !["--check", "--help"].includes(argument)) || arguments_.length > 1) {
    throw new Error("Use no flags, --check, or --help.");
  }
  if (arguments_.includes("--help")) usage();
  else if (arguments_.includes("--check")) await checkImages();
  else await optimizeImages();
} catch (error) {
  console.error(`Image preparation stopped: ${error.message}`);
  process.exitCode = 1;
}
