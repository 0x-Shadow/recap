import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";

const root = process.cwd();
const output = path.join(root, "dist");
const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const base = (process.argv[2] ?? (repository ? "/" + repository : "")).replace(/\/$/, "");
if (base && !/^\/[\w-]+$/.test(base)) throw new Error("Use a base such as /recap");

// The original letter is stored in the saved page's serialized data.
const original = await readFile("index.html", "utf8");
let letter;
function findLetter(value) {
  if (!value || typeof value !== "object") return;
  if (value.slug === "demo-galaxy" && typeof value.message === "string") letter = value;
  for (const child of Object.values(value)) findLetter(child);
}
for (const match of original.matchAll(/<script>self\.__next_f\.push\((.*?)\)<\/script>/gs)) {
  try {
    const data = JSON.parse(match[1])[1];
    if (typeof data !== "string") continue;
    for (const line of data.split("\n")) {
      const separator = line.indexOf(":");
      if (separator < 0) continue;
      try { findLetter(JSON.parse(line.slice(separator + 1))); } catch {}
    }
  } catch {}
}
if (!letter) throw new Error("Could not find the letter in index.html");
const escape = text => String(text).replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[c]);

await rm(output, { recursive: true, force: true });
await mkdir(path.join(output, "besa"), { recursive: true });
await mkdir(path.join(output, "fonts"), { recursive: true });
const assets = [
  "ambient.js", "audio.js", "balloon.webp", "constellation.css", "constellation.js",
  "journey-art.js", "journey-data.js", "journey.css", "journey.js", "galaxy-scene.js",
  "galaxy-runtime.js", "galaxy-original.js", "galaxy-original-adapter.js", "back-to-friends.mp3",
  "galaxy.jpg", "photo.jpg", "pages.css", "pages.js"
];
const digest = createHash("sha256").update(base);
for (const name of assets.filter(name => /\.(js|css)$/.test(name))) {
  digest.update(await readFile(path.join("besa", name)));
}
const version = digest.digest("hex").slice(0, 12);
for (const name of assets) {
  const source = path.join("besa", name), target = path.join(output, "besa", name);
  if (/\.(js|css)$/.test(name)) {
    const text = (await readFile(source, "utf8"))
      .replaceAll("/besa/", base + "/besa/")
      .replaceAll("/fonts/", base + "/fonts/");
    await writeFile(target, text);
  } else await cp(source, target);
}
await cp("fonts/marck-script-e4bf00cfb4.woff2", path.join(output, "fonts", "marck-script-e4bf00cfb4.woff2"));
await cp("_next/static/immutable/chunks/36uktu8t5__5m.js", path.join(output, "besa", "three-original.js"));
const paragraphs = letter.message.split(/\n\s*\n/).map(p => "<p>" + escape(p).replaceAll("\n", "<br>") + "</p>").join("\n");
const html = `<!doctype html>
<html lang="el"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Για την Μπέσα — ένα γράμμα</title>
<link rel="stylesheet" href="${base}/besa/pages.css">
<link rel="stylesheet" href="${base}/besa/constellation.css">
<link rel="stylesheet" href="${base}/besa/journey.css"></head>
<body>
<canvas id="luna-snow" aria-hidden="true" style="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0"></canvas>
<button id="luna-music" type="button" aria-label="Παίξε μουσική">♪</button>
<main><button type="button" class="env-arrive" hidden>Άνοιξε το γράμμα</button>
<article class="letter-paper" hidden><div class="letter-snow" aria-hidden="true">❄</div>
${paragraphs}<p class="letter-signature">${escape(letter.signature)}</p>
<button class="letter-next" type="button">πάτα εδώ, υπάρχει μια έκπληξη 🤍</button></article>
<section class="galaxy-section" hidden>
<div class="galaxy-frame" role="img" aria-label="Ο γαλαξίας μας" data-galaxy-image="${base}/besa/galaxy.jpg">
<button class="galaxy-button" type="button">Πάτα!</button></div>
<button class="galaxy-reset" type="button" hidden>↶ Πίσω στον γαλαξία</button>
<p>Σ' αγαπώ, Μπέσα μου</p></section></main>
<script src="${base}/besa/journey-data.js"></script>
<script src="${base}/besa/constellation.js"></script>
<script src="${base}/besa/audio.js"></script>
<script src="${base}/besa/ambient.js"></script>
<script src="${base}/besa/journey-art.js"></script>
<script src="${base}/besa/galaxy-scene.js"></script>
<script src="${base}/besa/galaxy-runtime.js"></script>
<script src="${base}/besa/three-original.js"></script>
<script src="${base}/besa/galaxy-original.js"></script>
<script src="${base}/besa/galaxy-original-adapter.js"></script>
<script src="${base}/besa/pages.js"></script>
<script src="${base}/besa/journey.js"></script>
</body></html>`;
const versionedHtml = html.replace(/(src|href)="([^"]+\.(?:js|css))"/g,
  (_, attribute, url) => `${attribute}="${url}?v=${version}"`);
await writeFile(path.join(output, "index.html"), versionedHtml);
await writeFile(path.join(output, ".nojekyll"), "");
console.log("Built GitHub Pages site in dist" + (base ? " for " + base : ""));
