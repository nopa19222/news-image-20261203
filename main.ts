// news-image-20261203 — writes the pre-drawn entry.png to the output directory.
// The image is deterministic: the same bytes are written on every run.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.png"), readFileSync(join(here, "entry.png")));
