import fs from "node:fs";
import path from "node:path";

const name = process.env.AXIS_NEXT_DIST_DIR || ".next";
const root = path.resolve(process.cwd());
const target = path.resolve(root, name);
if (!/^\.next(?:-[a-z0-9-]+)?$/.test(name) || path.dirname(target) !== root) {
  throw new Error("Build output must be a .next directory directly inside the project.");
}
fs.rmSync(target, { recursive: true, force: true, maxRetries: 5, retryDelay: 250 });
