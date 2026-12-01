// main.ts — entrypoint for the post-x-the-agent-builds-a-game-from-20261201-0800 entry.
// The entry is an X post, so this program only copies POST.json from the
// repository into /output, where the house reads it and the post's counts.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const postPath = join(botDir, "POST.json");

// Fail loudly on a malformed POST.json instead of copying a broken entry.
const post = JSON.parse(readFileSync(postPath, "utf8")) as { url?: unknown };
if (typeof post.url !== "string" || !post.url.startsWith("https://")) {
  throw new Error('POST.json must hold {"url": "https://x.com/<handle>/status/<id>"}');
}

mkdirSync(outDir, { recursive: true });
copyFileSync(postPath, join(outDir, "POST.json"));
