import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const media = /\.(png|jpe?g|webp|svg|gif|ico|avif|glb|gltf|usdz|bin|ktx2?|hdr|exr|mp4|webm|mov|mp3|wav|ogg|woff2?|ttf|otf|pdf)(?:[?#].*)?$/i;
const problems = [];
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  });
}
for (const file of ["public", "app"].flatMap(walk)) {
  if (media.test(file)) problems.push(`Local media file: ${file}`);
}
// Next can also emit media imported by third-party CSS and packages.
const buildStatic = path.join(process.env.AXIS_NEXT_DIST_DIR || ".next", "static");
if (process.argv.includes("--build") && fs.existsSync(buildStatic)) {
  for (const file of walk(buildStatic)) {
    if (media.test(file)) problems.push(`Bundled media: ${file}`);
  }
}
for (const file of ["app", "components", "src", "lib", "hooks", "public", "content"].flatMap(walk)
  .filter((file) => /\.(tsx?|jsx?|css|html|json)$/.test(file) && !file.includes(`${path.sep}vendor${path.sep}`))) {
  if (file.endsWith("grove-media.json")) continue;
  const text = fs.readFileSync(file, "utf8");
  if (/data:(?:image|font|audio|video)\/[^\s"']*;base64,[A-Za-z0-9+/=]{30}|data:image\/svg\+xml(?:;utf8)?,(?:<svg|%3Csvg)/.test(text)) problems.push(`Embedded media: ${file}`);
  if (/next\/font\/local/.test(text)) problems.push(`Local font loader: ${file}`);
  if (/\.(tsx?|jsx?)$/.test(file)) {
    const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
    function visit(node) {
      if ((ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) && node.text.startsWith("/") && media.test(node.text)) {
        // Manifest keys are identifiers, not served URLs.
        const parent = node.parent;
        let expression = node;
        while (ts.isBinaryExpression(expression.parent)) expression = expression.parent;
        const lookup = ts.isCallExpression(expression.parent) && expression.parent.expression.getText(source) === "groveMediaUrl";
        if (!(ts.isPropertyAssignment(parent) && parent.name === node) && !(ts.isElementAccessExpression(parent) && parent.argumentExpression === node) && !lookup) {
          problems.push(`Local media URL: ${file}:${source.getLineAndCharacterOfPosition(node.getStart()).line + 1}: ${node.text}`);
        }
      }
      ts.forEachChild(node, visit);
    }
    visit(source);
  }
  if (/\.(css|html)$/.test(file) && /(?:url\(\s*["']?|(?:src|poster|href)=["'])\/(?!\/)[^"'\s)<>]+\.(?:png|jpe?g|webp|svg|glb|mp4|webm|woff2?|ttf|otf)/i.test(text)) {
    problems.push(`Local media reference: ${file}`);
  }
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exitCode = 1;
} else console.log("Grove media check passed: no local media files, local URLs, embedded assets, or local font loaders.");
