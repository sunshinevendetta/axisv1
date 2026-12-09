import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const manifestPath = "src/content/grove-media.json";
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const known = new Map(Object.values(manifest).map((entry) => [entry.sha256, entry]));
const pending = new Map();
function walk(dir) { return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]); }
const files = ["app", "components", "src", "public", "content", "data"].flatMap(walk)
  .filter((file) => /\.(tsx?|js|json|css|html)$/.test(file) && !file.includes("vendor") && !file.endsWith("grove-media.json") && !file.endsWith("artist-image-sources.json"));
const urls = new Set();
for (const file of files) {
  for (const match of fs.readFileSync(file, "utf8").matchAll(/https?:\/\/[^\s"'`<>\\)]+/g)) {
    const url = match[0].replace(/[,;]$/, "");
    if (url.includes("grove.storage") || /[{}]|example\.com|thisartworkdoesnotexist\.com/.test(url)) continue;
    if (/\.(png|jpe?g|webp|svg|gif|glb|mp4|webm|woff2?|ttf|otf|hdr)([?#].*)?$/i.test(url)
      || /images\.lumacdn|images\.unsplash|i\.scdn|choicecdn\.com|decentralized-content\.com|pbs\.twimg\.com|i\.ytimg\.com|mzstatic\.com|images\.ra\.co|image-cdn|cdn-images\.dzcdn\.net/.test(url)) urls.add(url);
  }
}
for (const name of ["potsdamer_platz_1k.hdr", "studio_small_03_1k.hdr"]) urls.add(`https://raw.githack.com/pmndrs/drei-assets/456060a26bbeb8fdf79326f224b6d99b8bcce736/hdri/${name}`);
if (process.argv.includes("--artist-recovery")) {
  for (const entry of JSON.parse(fs.readFileSync("tmp/artist-recovered-sources.json", "utf8"))) {
    if (entry.source) urls.add(entry.source);
  }
}
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const failures = [];
const queue = [...urls];
let completed = 0;
async function mirror(url) {
  if (manifest[`remote:${url}`]) return;
  let response;
  try {
    response = await fetch(url, { signal: AbortSignal.timeout(20000) });
  } catch (error) {
    if (!url.startsWith("https://raw.githack.com/pmndrs/drei-assets/")) throw error;
    response = await fetch(url.replace("raw.githack.com", "raw.githubusercontent.com"), { signal: AbortSignal.timeout(30000) });
  }
  if (!response.ok && url.includes("choicecdn.com/")) {
    const encoded = url.split("/").pop();
    const underlying = Buffer.from(encoded, "base64").toString("utf8");
    if (underlying.startsWith("https://")) response = await fetch(underlying, { signal: AbortSignal.timeout(30000) });
  }
  if (!response.ok) throw new Error(`Source ${response.status}`);
  const contentType = response.headers.get("content-type")?.split(";")[0] || (url.endsWith(".hdr") ? "application/hdr" : "application/octet-stream");
  if (contentType.includes("text/html")) throw new Error("Source is an HTML page");
  const bytes = Buffer.from(await response.arrayBuffer());
  const sha256 = hash(bytes);
  const extension = contentType.startsWith("image/") ? contentType.split("/")[1].replace("svg+xml", "svg") : url.split(".").pop()?.split("?")[0];
  const archive = path.resolve(".local-archive/grove-media/remote", `${sha256}.${/^[a-z0-9]{1,8}$/i.test(extension || "") ? extension : "bin"}`);
  await fs.promises.mkdir(path.dirname(archive), { recursive: true });
  await fs.promises.writeFile(archive, bytes);
  let entry = known.get(sha256);
  if (!entry) {
    if (!pending.has(sha256)) pending.set(sha256, (async () => {
      const upload = await fetch("https://api.grove.storage/?chain_id=232", {
        method: "POST", headers: { "Content-Type": contentType }, body: bytes, signal: AbortSignal.timeout(120000),
      });
      if (!upload.ok) throw new Error(`Grove ${upload.status}`);
      const result = await upload.json();
      const resource = Array.isArray(result) ? result[0] : result.items?.[0] ?? result;
      const gateway = resource.gateway_url;
      if (!gateway || new URL(gateway).hostname !== "api.grove.storage") throw new Error("Missing Grove URL");
      for (let check = 0; check < 15; check++) {
        const download = await fetch(gateway, { signal: AbortSignal.timeout(120000) });
        if (download.ok && hash(Buffer.from(await download.arrayBuffer())) === sha256) {
          const verified = { url: gateway, uri: resource.uri, sha256, size: bytes.length, contentType };
          known.set(sha256, verified);
          return verified;
        }
        await new Promise((resolve) => setTimeout(resolve, 3000));
      }
      throw new Error("Grove verification failed");
    })());
    entry = await pending.get(sha256);
  }
  manifest[`remote:${url}`] = entry;
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
}
await Promise.all(Array.from({ length: 3 }, async () => {
  while (queue.length) {
    const url = queue.shift();
    try { await mirror(url); }
    catch (error) { failures.push({ url, error: error.message }); }
    completed++;
    if (completed % 20 === 0) console.log(`${completed}/${urls.size} remote media processed; ${failures.length} unavailable.`);
  }
}));
for (const file of files) {
  let text = fs.readFileSync(file, "utf8");
  const before = text;
  for (const [key, entry] of Object.entries(manifest).filter(([key]) => key.startsWith("remote:")).sort(([a], [b]) => b.length - a.length)) {
    text = text.replaceAll(key.slice(7), entry.url);
  }
  if (text !== before) fs.writeFileSync(file, text);
}
fs.writeFileSync("tmp/grove-remote-failures.json", JSON.stringify(failures, null, 2) + "\n");
console.log(`Mirrored ${urls.size - failures.length}/${urls.size} remote media; ${failures.length} unavailable sources recorded.`);
