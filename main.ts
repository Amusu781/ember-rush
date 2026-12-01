// Ember Rush — entry program for make.fun's "The agent builds a game from one prompt".
// The entry itself is a post on X, so all this program has to do is hand the
// grader the post's address: it copies POST.json from the repository root into
// the output directory, byte for byte. It checks the address looks like an X
// post first, and warns (without failing) when it is still the placeholder.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The grader mounts the output directory already made, so only create it
// when it is missing. Nothing here is cleared or deleted: one file is copied.
if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}

const src = join(botDir, "POST.json");
const raw = readFileSync(src);

let url = "";
try {
  url = JSON.parse(raw.toString("utf8")).url ?? "";
} catch {
  console.error("POST.json is not valid JSON");
  process.exit(1);
}

const looksLikePost =
  /^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+/.test(url);
if (!looksLikePost) {
  console.error("POST.json does not name an X post yet:", JSON.stringify(url));
}

writeFileSync(join(outDir, "POST.json"), raw);
console.log("POST.json copied to", outDir);
