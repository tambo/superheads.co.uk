import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

const walk = directory => fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
  const file = path.join(directory, entry.name);
  return entry.isDirectory() ? walk(file) : [file];
});
const files = walk("out");
assert(fs.existsSync("out/index.html"));
assert(fs.existsSync("out/.htaccess"), "Static Apache configuration must be present");
const allowedPhp = new Set(["out/audio/audio-common.php", "out/audio/audio-list.php", "out/audio/audio-proxy.php"].map(file => path.normalize(file)));
assert(files.every(file => (!/\.php$/i.test(file) || allowedPhp.has(file)) && !/\.(phtml|phar|asp|aspx|swf|fla|mov)$/i.test(file) && !file.includes("archive/")));
for (const file of allowedPhp) assert(fs.existsSync(file), `Missing approved audio endpoint: ${file}`);
const html = fs.readFileSync("out/index.html", "utf8");
for (const asset of ["4.svg", "18.svg"]) assert(fs.existsSync(`out/artwork/home/${asset}`));
assert(!fs.existsSync("out/video/suzanna_intro.mp4") && !html.includes("suzanna_intro"), "The intro video must not be shipped");
assert(html.includes("Context Navigation") && html.includes("Content controls"), "AV LAB must render on first load");
console.log(`PASS: static homepage and ${files.length} output files; only approved audio PHP, no legacy runtime or archive.`);