import fs from "node:fs";
import path from "node:path";

const manifest = JSON.parse(fs.readFileSync("src/content/grove-media.json", "utf8"));
const artists = JSON.parse(fs.readFileSync("public/data/artists.json", "utf8"));
const recovered = JSON.parse(fs.readFileSync("tmp/artist-recovered-sources.json", "utf8"));
const albums = JSON.parse(fs.readFileSync("tmp/album-recovered-sources.json", "utf8"));
const replacements = new Map();
const provenance = [];
const unresolved = [];
for (const artist of artists) {
  const source = recovered.find((entry) => entry.name === artist.name);
  const uploaded = source?.source ? manifest[`remote:${source.source}`] || Object.values(manifest).find((entry) => entry.url === source.source) : null;
  if (!uploaded) { unresolved.push(artist.name); continue; }
  replacements.set(artist.image, uploaded.url);
  artist.image = uploaded.url;
  if (source.handle) artist.link = `https://zora.co/@${source.handle}`;
  provenance.push({ artist: artist.name, sourceUrl: source.source, sourcePage: source.sourcePage || artist.link, groveUrl: uploaded.url });
}
fs.writeFileSync("public/data/artists.json", JSON.stringify(artists, null, 2) + "\n");
for (const album of albums) replacements.set(album.old, album.source);
function walk(dir) { return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]); }
for (const file of ["app", "components", "src", "public", "content", "data"].flatMap(walk)
  .filter((file) => /\.(tsx?|js|json|css|html)$/.test(file) && !file.includes("vendor") && !file.endsWith("grove-media.json"))) {
  let text = fs.readFileSync(file, "utf8");
  const before = text;
  for (const [oldUrl, newUrl] of [...replacements].sort(([a], [b]) => b.length - a.length)) text = text.replaceAll(oldUrl, newUrl);
  text = text.replace(/(https:\/\/api\.grove\.storage\/[a-f0-9]{64})&[^\s"'`<>\\)]+/g, "$1");
  if (text !== before) fs.writeFileSync(file, text);
}
fs.writeFileSync("src/content/artist-image-sources.json", JSON.stringify(provenance, null, 2) + "\n");
console.log(`Applied ${provenance.length} recovered artist images. Unresolved: ${unresolved.join(", ")}`);
