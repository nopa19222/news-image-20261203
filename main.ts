// news-image-20261203 — writes the pre-drawn entry.png to the output directory.
// Output contract:
//   - Reads entry.png next to this file (a deterministic 1024x1024 PNG with
//     48 verified world-news stories from 3 December 2026).
//   - Writes the identical bytes to $MAKEFUN_OUTPUT_DIR/entry.png
//     (defaults to /output when the variable is unset).
//   - Deterministic: the same bytes are written on every run; the output
//     file is byte-identical to the source image.
//   - Runs on Node 22 (node22); uses only the Node standard library.
import { readFileSync, writeFileSync, mkdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
const bytes = readFileSync(join(here, "entry.png"));
const dest = join(out, "entry.png");
writeFileSync(dest, bytes);
console.log(`wrote ${dest} (${statSync(dest).size} bytes, 1024x1024 PNG)`);
