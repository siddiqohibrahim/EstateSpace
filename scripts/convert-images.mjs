import sharp from "sharp";
import { readdir } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("src/assets");

let converted = 0;
let failed = 0;

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      await walk(fullPath);
      continue;
    }

    if (!entry.isFile() || !entry.name.toLowerCase().endsWith(".png")) {
      continue;
    }

    const output = fullPath.replace(/\.png$/i, ".webp");

    try {
      await sharp(fullPath)
        .resize({
          width: 2000,
          withoutEnlargement: true,
        })
        .webp({
          quality: 84,
          effort: 5,
        })
        .toFile(output);

      console.log(`Converted: ${path.relative(root, fullPath)}`);
      converted++;
    } catch (error) {
      console.error(`Failed: ${fullPath}`, error.message);
      failed++;
    }
  }
}

await walk(root);

console.log("\nImage conversion finished.");
console.log(`Successfully converted: ${converted}`);
console.log(`Failed: ${failed}`);
