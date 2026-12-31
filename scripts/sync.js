// Copies the mod from the Herdr home into this repo.
// Edit in Herdr (it reloads on save), then run: node scripts/sync.js
// Files Herdr writes itself (jsconfig.json, *.d.ts) and hidden files are left out.
// Uses copyFileSync per file: fs.cpSync crashes on some Windows paths.
const fs = require("fs");
const path = require("path");
const os = require("os");

const home = process.env.HERDR_HOME || path.join(os.homedir(), ".config", "herdr-app");
const repo = path.resolve(__dirname, "..");
const skip = (name) => name === "jsconfig.json" || name.endsWith(".d.ts") || name.startsWith(".");

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const name of fs.readdirSync(from)) {
    if (skip(name)) continue;
    const a = path.join(from, name), b = path.join(to, name);
    if (fs.statSync(a).isDirectory()) copyDir(a, b);
    else fs.copyFileSync(a, b);
  }
}

// Start clean so files deleted in Herdr disappear here too.
fs.rmSync(path.join(repo, "mods/agent-inbox"), { recursive: true, force: true });
copyDir(path.join(home, "mods/agent-inbox"), path.join(repo, "mods/agent-inbox"));
console.log(`synced from ${home}`);
