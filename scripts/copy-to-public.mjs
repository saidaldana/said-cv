/**
 * Vercel sirve public/. Los archivos fuente se mantienen en la raíz para GitHub Pages.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const outDir = path.join(root, "public");

fs.mkdirSync(outDir, { recursive: true });
for (const file of ["index.html", "robots.txt", "sitemap.xml", "google8bbb10d599daa602.html"]) {
  fs.copyFileSync(path.join(root, file), path.join(outDir, file));
  console.log(`copy-to-public: ${file} → public/${file}`);
}
