import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";

const manifest = JSON.parse(await fs.readFile("src/content/grove-media.json", "utf8"));
const archive = path.resolve(".local-archive/grove-media");
const downloaded = new Map();
let count = 0;
for (const [key, entry] of Object.entries(manifest)) {
  if (!key.startsWith("/") && !key.startsWith("inline:")) continue;
  const relative = key.startsWith("inline:")
    ? `inline/${entry.sha256}.${entry.contentType.split("/")[1].replace("svg+xml", "svg")}`
    : key === "/favicon.ico" ? "app/favicon.ico" : "public" + key;
  const destination = path.resolve(archive, relative);
  if (!destination.startsWith(archive + path.sep)) throw new Error("Invalid archive path");
  const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
  try { if (hash(await fs.readFile(destination)) === entry.sha256) continue; } catch {}
  const original = key.startsWith("inline:") ? { status: 1 }
    : spawnSync("git", ["show", `HEAD:${relative}`], { maxBuffer: 150 * 1024 * 1024 });
  let bytes = original.status === 0 && hash(original.stdout) === entry.sha256 ? original.stdout : downloaded.get(entry.sha256);
  if (!bytes) {
    const response = await fetch(entry.url, { signal: AbortSignal.timeout(120000) });
    if (!response.ok) throw new Error(`Archive download ${response.status}: ${key}`);
    bytes = Buffer.from(await response.arrayBuffer());
    downloaded.set(entry.sha256, bytes);
  }
  if (hash(bytes) !== entry.sha256) throw new Error(`Archive hash mismatch: ${key}`);
  await fs.mkdir(path.dirname(destination), { recursive: true });
  await fs.writeFile(destination, bytes);
  count++;
}
console.log(`Preserved ${count} original files in ${archive}.`);
