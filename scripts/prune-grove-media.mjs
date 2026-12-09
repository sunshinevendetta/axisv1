import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const root = process.cwd();
const publicRoot = path.resolve(root, "public");
const manifest = JSON.parse(fs.readFileSync("src/content/grove-media.json", "utf8"));
let count = 0;
for (const [key, entry] of Object.entries(manifest)) {
  if (!key.startsWith("/")) continue;
  const file = key === "/favicon.ico" ? path.resolve(root, "app/favicon.ico")
    : path.resolve(publicRoot, "." + key);
  if (file !== path.resolve(root, "app/favicon.ico") && !file.startsWith(publicRoot + path.sep)) throw new Error("Asset outside public");
  if (!fs.existsSync(file)) continue;
  const sha256 = createHash("sha256").update(fs.readFileSync(file)).digest("hex");
  if (sha256 !== entry.sha256 || new URL(entry.url).hostname !== "api.grove.storage") throw new Error(`Unverified media: ${key}`);
  fs.unlinkSync(file);
  count++;
}
console.log(`Removed ${count} verified local media files.`);
