import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const botDir =
  process.env.MAKEFUN_BOT_DIR ?? path.dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = path.resolve(botDir, "entry.png");
const destination = path.resolve(outputDir, "entry.png");

if (!fs.existsSync(source)) {
  throw new Error(`entry.png not found in ${botDir}`);
}

fs.mkdirSync(outputDir, { recursive: true });
if (source !== destination) {
  fs.copyFileSync(source, destination);
}
