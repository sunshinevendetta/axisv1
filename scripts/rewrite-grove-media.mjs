import fs from "node:fs";
import path from "node:path";

const manifest = JSON.parse(fs.readFileSync("src/content/grove-media.json", "utf8"));
const roots = ["app", "components", "src", "lib", "hooks", "content", "public", "data"];
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  });
}
const entries = Object.entries(manifest).filter(([key]) => key.startsWith("/")).sort(([a], [b]) => b.length - a.length);
let changed = 0;
for (const file of roots.flatMap(walk).filter((file) => /\.(ts|tsx|js|jsx|css|html|json)$/.test(file))) {
  if (file.replaceAll("\\", "/") === "src/content/grove-media.json" || file.endsWith("brand-email.ts") || file.includes(`${path.sep}vendor${path.sep}`)) continue;
  let text = fs.readFileSync(file, "utf8");
  if (text.startsWith("function groveMediaUrl")) continue;
  const before = text;
  const normalized = file.split(path.sep).join("/");
  for (const [key, entry] of entries) {
    // Match full asset paths, never the tail of an existing external URL.
    for (const origin of ["https://axis.show", "https://www.axis.show"]) text = text.replaceAll(origin + key, entry.url);
    const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    text = text.replace(new RegExp(`(?<![a-zA-Z0-9/:.-])${escaped}(?=[\\s\\x22\\x27\\x60)\\\\?#<>]|$)`, "g"), entry.url);
    if (normalized.startsWith("public/")) {
      const relative = path.posix.relative(path.posix.dirname(normalized.slice(7)), key.slice(1));
      for (const candidate of [relative, "./" + relative]) {
        if (!candidate || candidate === key) continue;
        const pattern = candidate.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        text = text.replace(new RegExp(`(?<=[\\x22\\x27(])${pattern}(?=[\\x22\\x27)\\s?#])`, "g"), entry.url);
      }
    }
  }
  // The old missing .ico now uses the real, hosted PNG.
  text = text.replaceAll('"/favicon.ico"', JSON.stringify(manifest["/favicon.png"].url));
  if (/content\.js$/.test(file) && /var root = /.test(text) && !text.startsWith("function groveMediaUrl")) {
    const root = text.match(/var root = "([^"]+)"/)?.[1];
    // Resolve assembled badge/logo URLs before HTML is created.
    text = text.replace(/\+ root \+ ('\/[^']*') \+ (\(tone \|\| "ivory"\)|tone|slug) \+ '(\.(?:png|svg))"/g,
      (_, segment, variable, ext) => `+ groveMediaUrl(root + ${segment} + ${variable} + '${ext}') + '"`);
    text = text.replace(/\+ root \+ '(\/[^']*\.(?:png|svg))"/g,
      (_, suffix) => `+ groveMediaUrl(root + '${suffix}') + '"`);
    text = text.replace('var src = "/aicreativeclub/past-events/event-" + photo[0] + ".webp";',
      'var src = groveMediaUrl("/aicreativeclub/past-events/event-" + photo[0] + ".webp");');
    if (text.includes("groveMediaUrl(")) {
      const urls = Object.fromEntries(entries.filter(([key]) => key.startsWith(root + "/") || key.startsWith("/aicreativeclub/past-events/")).map(([key, value]) => [key, value.url]));
      text = `function groveMediaUrl(key) {\n  var urls = ${JSON.stringify(urls, null, 2)};\n  if (!urls[key]) throw new Error("Unknown Grove media: " + key);\n  return urls[key];\n}\n` + text;
    }
  }
  if (text !== before) { fs.writeFileSync(file, text); changed++; }
}
console.log(`Updated ${changed} source files to direct Grove URLs.`);
