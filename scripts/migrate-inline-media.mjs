import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const manifestPath = "src/content/grove-media.json";
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const known = new Map(Object.values(manifest).map((entry) => [entry.sha256, entry]));
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  });
}
const dataPattern = /data:(?:(?:image|font)\/[\w.+-]+;base64,[A-Za-z0-9+/=]+|image\/svg\+xml(?:;utf8)?,(?:<svg[\s\S]*?<\/svg>|%3Csvg[\s\S]*?%3C\/svg%3E))/g;
let count = 0;
for (const file of ["app", "components", "public"].flatMap(walk).filter((file) => /\.(tsx?|jsx?|css|html)$/.test(file) && !file.includes(`${path.sep}vendor${path.sep}`))) {
  let text = fs.readFileSync(file, "utf8");
  const matches = [...new Set(text.match(dataPattern) ?? [])];
  for (const data of matches) {
    const separator = data.indexOf(",");
    const header = data.slice(5, separator);
    const contentType = header.split(";")[0];
    const payload = data.slice(separator + 1);
    const bytes = header.includes("base64") ? Buffer.from(payload, "base64")
      : Buffer.from(decodeURIComponent(payload.replace(/%(?![\da-f]{2})/gi, "%25")));
    const sha256 = createHash("sha256").update(bytes).digest("hex");
    let entry = known.get(sha256);
    if (!entry) {
      const upload = await fetch("https://api.grove.storage/?chain_id=232", {
        method: "POST", headers: { "Content-Type": contentType }, body: bytes,
        signal: AbortSignal.timeout(120000),
      });
      if (!upload.ok) throw new Error(`Inline upload: ${upload.status}`);
      const result = await upload.json();
      const resource = Array.isArray(result) ? result[0] : result.items?.[0] ?? result;
      const url = resource.gateway_url;
      if (!url || new URL(url).hostname !== "api.grove.storage") throw new Error("Missing Grove URL");
      let verified = false;
      for (let attempt = 0; attempt < 15; attempt++) {
        const download = await fetch(url, { signal: AbortSignal.timeout(120000) });
        if (download.ok && createHash("sha256").update(Buffer.from(await download.arrayBuffer())).digest("hex") === sha256) {
          verified = true;
          break;
        }
        await new Promise((resolve) => setTimeout(resolve, 3000));
      }
      if (!verified) throw new Error(`Inline verification failed: ${file}`);
      entry = { url, uri: resource.uri, sha256, size: bytes.length, contentType };
      known.set(sha256, entry);
    }
    manifest[`inline:${sha256}`] = entry;
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
    text = text.replaceAll(data, entry.url);
    count++;
    console.log(`Externalized inline ${contentType}: ${file}`);
  }
  // The source logo is now a Grove URL, so copy it using its class.
  if (matches.length && file.endsWith("axis-vertical.html")) text = text.replace('img[src^="data:image"]', "img.ax-logo[src]");
  if (matches.length) fs.writeFileSync(file, text);
}
console.log(`Externalized ${count} inline media references.`);
