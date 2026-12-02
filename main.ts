// main.ts — entrypoint for the make.fun post-x bounty.
// Its only job: copy POST.json from the repository root into the
// output directory, so the house can read the X post's address.
// Runs on Node 22 with the standard library only; no network.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const postPath = join(repoDir, "POST.json");

// Fail loudly on a malformed post file instead of copying garbage.
const post = JSON.parse(readFileSync(postPath, "utf8")) as { url?: unknown };
if (typeof post.url !== "string" || !post.url.startsWith("https://")) {
  throw new Error("POST.json must hold {\"url\": \"https://x.com/<handle>/status/<id>\"}");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(postPath, join(outDir, "POST.json"));
console.log("POST.json copied to " + join(outDir, "POST.json"));
console.log("Post: " + post.url);
