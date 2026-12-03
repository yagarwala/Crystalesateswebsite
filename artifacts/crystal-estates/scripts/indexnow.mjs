#!/usr/bin/env node
// IndexNow ping for crystalestates.us. Run AFTER each publish.
//
//   node artifacts/crystal-estates/scripts/indexnow.mjs            # submit all sitemap URLs
//   node artifacts/crystal-estates/scripts/indexnow.mjs --dry-run  # print the payload, send nothing
//   node artifacts/crystal-estates/scripts/indexnow.mjs --sitemap ./public/sitemap.xml --dry-run
//
// The key is read from the single <32 hex>.txt file in public/, so there is
// nothing to keep in sync. The script refuses to ping unless
// https://crystalestates.us/<key>.txt is live and returns the key.
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const HOST = "crystalestates.us";
const ORIGIN = `https://${HOST}`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const publicDir = path.resolve(import.meta.dirname, "../public");

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const sitemapArg = args.includes("--sitemap") ? args[args.indexOf("--sitemap") + 1] : `${ORIGIN}/sitemap.xml`;

async function findKey() {
  const files = (await readdir(publicDir)).filter((f) => /^[0-9a-f]{32}\.txt$/.test(f));
  if (files.length !== 1) throw new Error(`Expected exactly one <32 hex>.txt key file in ${publicDir}, found ${files.length}.`);
  const key = (await readFile(path.join(publicDir, files[0]), "utf8")).trim();
  if (`${key}.txt` !== files[0]) throw new Error(`Key file ${files[0]} does not contain its own name.`);
  return key;
}

async function readSitemap(source) {
  if (/^https?:\/\//.test(source)) {
    const res = await fetch(source);
    if (!res.ok) throw new Error(`Sitemap ${source} returned ${res.status}`);
    return res.text();
  }
  return readFile(path.resolve(source), "utf8");
}

const key = await findKey();
const keyLocation = `${ORIGIN}/${key}.txt`;
const xml = await readSitemap(sitemapArg);
const urlList = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)]
  .map((m) => m[1])
  .filter((u) => u.startsWith(`${ORIGIN}/`));
if (urlList.length === 0) throw new Error("No URLs found in the sitemap.");

const payload = { host: HOST, key, keyLocation, urlList };
console.log(`IndexNow: ${urlList.length} URLs, key ${key}`);

if (dryRun) {
  console.log(JSON.stringify(payload, null, 2));
  console.log("Dry run: nothing sent.");
  process.exit(0);
}

const live = await fetch(keyLocation);
const liveBody = live.ok ? (await live.text()).trim() : "";
if (liveBody !== key) {
  console.error(`Key file not live yet at ${keyLocation} (status ${live.status}). Publish first, then re-run.`);
  process.exit(1);
}

const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});
console.log(`IndexNow response: ${res.status} ${res.statusText}`);
if (res.status !== 200 && res.status !== 202) {
  console.error(await res.text());
  process.exit(1);
}
