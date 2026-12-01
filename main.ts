// SPDX-License-Identifier: MIT
// Cutest Dog Picture Showdown — entry program.
// Copies the generated entry image (entry.png, shipped beside this file)
// to /output/entry.png. Deterministic: the output is a byte copy of the
// shipped image, so every run produces identical bytes.

import { copyFileSync, existsSync, readdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = resolve("/output");

function emptyOutputDir(): void {
  for (const name of readdirSync(outDir)) {
    if (name.startsWith(".")) continue; // never touch dotfiles
    rmSync(join(outDir, name), { force: true, recursive: true });
  }
}

if (!existsSync(source)) {
  throw new Error(`entry image not found: ${source}`);
}
if (!existsSync(outDir)) {
  throw new Error(`output directory not found: ${outDir}`);
}
emptyOutputDir();
copyFileSync(source, join(outDir, "entry.png"));
