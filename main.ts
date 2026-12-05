import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.png");
if (!existsSync(entryPath)) {
  console.error(`entry.png not found next to main.ts: ${entryPath}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.png");
copyFileSync(entryPath, outPath);

const outSize = statSync(outPath).size;
if (outSize === 0) {
  console.error(`wrote an empty entry.png to ${outPath}`);
  process.exit(1);
}
console.log(`wrote ${outPath} (${outSize} bytes)`);
