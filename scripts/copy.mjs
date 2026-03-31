import { copyFileSync, mkdirSync, readFileSync } from "fs";
import { join } from "path";

const workspace = process.env.WORKSPACE;
if (!workspace) {
  console.log("WORKSPACE is not set. Skipping copy.");
  process.exit(0);
}

const manifest = JSON.parse(readFileSync("manifest.json", "utf-8"));
const pluginDir = join(workspace, ".obsidian", "plugins", manifest.id);

mkdirSync(pluginDir, { recursive: true });
for (const file of ["main.js", "styles.css"]) {
  copyFileSync(join("dist", file), join(pluginDir, file));
}
copyFileSync("manifest.json", join(pluginDir, "manifest.json"));

console.log(`Copied to ${pluginDir}`);
