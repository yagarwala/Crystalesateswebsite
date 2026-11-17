import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const artifactDir = path.resolve(import.meta.dirname, "..");
const publicDir = path.join(artifactDir, "dist", "public");
const serverEntry = path.join(artifactDir, "dist", "ssr", "entry-server.js");
const { render } = await import(pathToFileURL(serverEntry).href);

const routes = [
  ["/", "index.html"],
  ["/about/", "about/index.html"],
  ["/approach/", "approach/index.html"],
  ["/founders/", "founders/index.html"],
  ["/partners/", "partners/index.html"],
  ["/partners/buyers/", "partners/buyers/index.html"],
  ["/partners/brokers/", "partners/brokers/index.html"],
  ["/partners/development/", "partners/development/index.html"],
  ["/landowners/", "landowners/index.html"],
  ["/private-access/", "private-access/index.html"],
  ["/contact/", "contact/index.html"],
  ["/faq/", "faq/index.html"],
  ["/privacy/", "privacy/index.html"],
  ["/__crystal_static_not_found__/", "404.html"],
];

for (const [route, filename] of routes) {
  const htmlPath = path.join(publicDir, filename);
  const html = await readFile(htmlPath, "utf8");
  const rootPattern = /<div id="root"><\/div>/;
  if (!rootPattern.test(html)) {
    throw new Error(`Expected an empty React root in ${filename}.`);
  }
  const markup = render(route);
  await writeFile(htmlPath, html.replace(rootPattern, `<div id="root">${markup}</div>`));
  console.log(`Prerendered ${route} -> ${filename}`);
}
