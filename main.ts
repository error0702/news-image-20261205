import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "./out");
if (existsSync(outDir) && !statSync(outDir).isDirectory()) {
  console.error(`output path is not a directory: ${outDir}`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });

if (!existsSync(source)) {
  console.error(`entry.png not found next to main.ts (${source})`);
  process.exit(1);
}

const target = join(outDir, "entry.png");
copyFileSync(source, target);

// Confirm the copy landed whole before reporting success.
if (statSync(target).size !== statSync(source).size) {
  console.error(`copy incomplete: ${target} differs in size from ${source}`);
  process.exit(1);
}
console.log(`wrote ${target}`);
