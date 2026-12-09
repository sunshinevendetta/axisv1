import fs from "node:fs";
import path from "node:path";

const manifest = JSON.parse(fs.readFileSync("src/content/grove-media.json", "utf8"));
const replacements = new Map();
for (const [key, entry] of Object.entries(manifest)) {
  if (!key.startsWith("file:data/articles/")) continue;
  const file = path.join(path.dirname(key.slice(5)), "post.json");
  const post = JSON.parse(fs.readFileSync(file, "utf8"));
  if (post.image_url) replacements.set(post.image_url, entry.url);
  post.image_url = entry.url;
  post.saved_image = entry.url;
  fs.writeFileSync(file, JSON.stringify(post, null, 2) + "\n");
}
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  });
}
let changed = 0;
for (const file of ["src", "content", "data", "public"].flatMap(walk).filter((file) => /\.(json|ts|tsx|js|html)$/.test(file) && !file.endsWith("grove-media.json"))) {
  let text = fs.readFileSync(file, "utf8");
  const before = text;
  for (const [oldUrl, newUrl] of replacements) text = text.replaceAll(oldUrl, newUrl);
  if (text !== before) { fs.writeFileSync(file, text); changed++; }
}
console.log(`Updated ${replacements.size} article image URLs across ${changed} additional files.`);
