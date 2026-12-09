import { createHash } from "node:crypto";
import { readFile, writeFile, readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const manifestPath = path.join(root, "src/content/grove-media.json");
const mime = {
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".svg": "image/svg+xml", ".gif": "image/gif",
  ".ico": "image/x-icon", ".avif": "image/avif", ".glb": "model/gltf-binary",
  ".gltf": "model/gltf+json", ".usdz": "model/vnd.usdz+zip",
  ".mp4": "video/mp4", ".webm": "video/webm", ".mov": "video/quicktime",
  ".mp3": "audio/mpeg", ".wav": "audio/wav", ".ogg": "audio/ogg",
  ".woff": "font/woff", ".woff2": "font/woff2", ".ttf": "font/ttf",
  ".otf": "font/otf", ".pdf": "application/pdf",
};
async function walk(dir) {
  return (await Promise.all((await readdir(dir, { withFileTypes: true })).map(async (entry) => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  }))).flat();
}
let manifest;
try { manifest = JSON.parse(await readFile(manifestPath, "utf8")); }
catch (error) { if (error.code !== "ENOENT") throw error; manifest = {}; }
const tracked = process.argv.includes("--remaining")
  ? spawnSync("git", ["ls-files", "-z"], { encoding: "utf8" }).stdout.split("\0").filter(Boolean)
    .filter((file) => !file.startsWith("public/") && file !== "app/favicon.ico").map((file) => path.join(root, file))
  : [];
const media = [...await walk(path.join(root, "public")), path.join(root, "app/favicon.ico"), ...tracked]
  .filter((file) => existsSync(file) && mime[path.extname(file).toLowerCase()]);
console.log(`Found ${media.length} public media files.`);
const byHash = new Map(Object.values(manifest).map((entry) => [entry.sha256, entry]));
await mkdir(path.dirname(manifestPath), { recursive: true });
for (const [index, file] of media.entries()) {
  const key = file === path.join(root, "app/favicon.ico") ? "/favicon.ico"
    : file.startsWith(path.join(root, "public") + path.sep)
      ? "/" + path.relative(path.join(root, "public"), file).split(path.sep).join("/")
      : "file:" + path.relative(root, file).split(path.sep).join("/");
  const bytes = await readFile(file);
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  if (manifest[key]?.sha256 === sha256) continue;
  let entry = byHash.get(sha256);
  if (!entry) {
    const contentType = mime[path.extname(file).toLowerCase()];
    let lastError;
    for (let attempt = 0; attempt < 4; attempt++) {
      try {
        const response = await fetch("https://api.grove.storage/?chain_id=232", {
          method: "POST", headers: { "Content-Type": contentType, "X-File-Name": encodeURIComponent(path.basename(file)) },
          body: bytes, signal: AbortSignal.timeout(120000),
        });
        if (!response.ok) throw new Error(`Upload ${response.status}: ${(await response.text()).slice(0, 200)}`);
        const result = await response.json();
        const resource = Array.isArray(result) ? result[0] : result.items?.[0] ?? result;
        const url = resource.gateway_url;
        if (!url || new URL(url).hostname !== "api.grove.storage") throw new Error("Missing Grove gateway URL");
        let download;
        for (let check = 0; check < 15; check++) {
          download = await fetch(url, { signal: AbortSignal.timeout(120000) });
          if (download.ok) break;
          await download.body?.cancel();
          await new Promise((resolve) => setTimeout(resolve, 3000));
        }
        if (!download?.ok) throw new Error(`Verification ${download?.status}`);
        const downloaded = Buffer.from(await download.arrayBuffer());
        if (createHash("sha256").update(downloaded).digest("hex") !== sha256) throw new Error("Verification hash mismatch");
        entry = { url, uri: resource.uri, sha256, size: bytes.length, contentType };
        byHash.set(sha256, entry);
        break;
      } catch (error) {
        lastError = error;
        await new Promise((resolve) => setTimeout(resolve, 1000 * (attempt + 1)));
      }
    }
    if (!entry) throw new Error(`Failed ${key}`, { cause: lastError });
  }
  manifest[key] = entry;
  await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
  console.log(`${index + 1}/${media.length} verified ${key} -> ${entry.url}`);
}
console.log(`Verified ${Object.keys(manifest).length} paths (${byHash.size} unique files).`);
const mediaTypes = Object.fromEntries(Object.values(manifest)
  .filter((entry) => /^(model|video)\//.test(entry.contentType))
  .map((entry) => [entry.url, entry.contentType.startsWith("model/") ? "model" : "video"]));
await writeFile(path.join(root, "src/content/grove-media-types.json"), JSON.stringify(mediaTypes, null, 2) + "\n");
