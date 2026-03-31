import { createInterface } from "readline";
import { readFileSync, writeFileSync } from "fs";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const ask = (question, defaultValue) =>
  new Promise((resolve) =>
    rl.question(
      `${question}${defaultValue ? ` (${defaultValue})` : ""}: `,
      (answer) => resolve(answer.trim() || defaultValue || "")
    )
  );

const manifest = JSON.parse(readFileSync("manifest.json", "utf-8"));
const pkg = JSON.parse(readFileSync("package.json", "utf-8"));

console.log("Setting up your Obsidian plugin. Press Enter to keep the current value.\n");

manifest.id = await ask("Plugin ID", manifest.id);
manifest.name = await ask("Plugin name", manifest.name);
manifest.description = await ask("Description", manifest.description);
manifest.author = await ask("Author", manifest.author);
manifest.authorUrl = await ask("Author URL", manifest.authorUrl);

pkg.name = manifest.id;

writeFileSync("manifest.json", JSON.stringify(manifest, null, 2) + "\n");
writeFileSync("package.json", JSON.stringify(pkg, null, 2) + "\n");

rl.close();
console.log("\nDone. manifest.json and package.json have been updated.");
