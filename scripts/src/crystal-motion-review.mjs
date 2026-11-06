import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";

const output = new URL("../../generated-artifacts/crystal-motion-review/", import.meta.url);
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ executablePath: "/repl/tools/bin/chromium", args: ["--no-sandbox", "--disable-dev-shm-usage"] });
const errors = [];
const result = { checks: [], samples: {}, errors };
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
page.on("pageerror", e => errors.push(e.message));
page.on("console", e => { if (e.type() === "error") errors.push(e.text()); });
const read = (selector, property) => page.locator(selector).evaluate((el, key) => getComputedStyle(el)[key], property);
try {
  await page.goto("http://localhost:80/", { waitUntil: "networkidle" });
  await page.getByRole("tab").first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 960 });
    await page.waitForTimeout(200);
    const alignment = await page.evaluate(() => {
      const line = document.querySelector('[data-testid="chapter-spine"]').getBoundingClientRect();
      const tabs = [...document.querySelectorAll('[role="tab"]')].map(el => el.getBoundingClientRect());
      return [Math.abs(line.top - tabs[0].top - tabs[0].height / 2), Math.abs(line.bottom - tabs[2].top - tabs[2].height / 2)];
    });
    assert.ok(alignment.every(n => n < 2), `Line endpoints align at ${width}: ${alignment}`);
  }
  const start = await read('[data-testid="img-theme"]', "objectPosition");
  await page.getByRole("tab").nth(2).click();
  await page.waitForTimeout(130);
  const middle = await read('[data-testid="img-theme"]', "objectPosition");
  const lineMiddle = await read('[data-testid="chapter-progress"]', "transform");
  await page.screenshot({ path: new URL("chapter-moving.png", output).pathname });
  await page.waitForTimeout(850);
  const end = await read('[data-testid="img-theme"]', "objectPosition");
  result.samples.chapter = { start, middle, end, lineMiddle };
  assert.notEqual(start, middle);
  assert.notEqual(middle, end);
  assert.equal(await page.locator('[data-testid="img-theme"]').count(), 1);
  await page.screenshot({ path: new URL("chapter-settled.png", output).pathname });
  result.checks.push("Continuous crop and connecting-line animation; endpoints aligned at 390/1440; no duplicate images");

  const wall = page.locator('[data-testid="wall-frame"]');
  await wall.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1600);
  const box = await wall.boundingBox();
  await page.mouse.move(box.x + 80, box.y + 70);
  await page.waitForTimeout(650);
  const left = await read('[data-testid="wall-light"]', "backgroundImage");
  assert.ok(Number(await read('[data-testid="wall-light"]', "opacity")) > 0.1);
  await page.mouse.move(box.x + box.width - 80, box.y + 120);
  await page.waitForTimeout(650);
  const right = await read('[data-testid="wall-light"]', "backgroundImage");
  assert.notEqual(left, right);
  assert.equal(await read('[data-testid="img-wall-sign"]', "transform"), "none");
  await page.screenshot({ path: new URL("wall-pointer.png", output).pathname });
  await page.mouse.move(0, 0);
  await page.waitForTimeout(600);
  assert.equal(Number(await read('[data-testid="wall-light"]', "opacity")), 0);
  result.checks.push("Wall pointer light follows and settles on leave, without transforming the photograph");

  await page.goto("http://localhost:80/founders", { waitUntil: "networkidle" });
  const details = page.locator("main button[aria-expanded]").last();
  await details.scrollIntoViewIfNeeded();
  const id = await details.getAttribute("aria-controls");
  await details.click();
  await page.waitForTimeout(80);
  const partial = await page.locator(`[id="${id}"]`).evaluate(el => el.getBoundingClientRect().height);
  await page.waitForTimeout(650);
  const full = await page.locator(`[id="${id}"]`).evaluate(el => el.getBoundingClientRect().height);
  assert.ok(partial > 0 && partial < full, `Measured smooth expansion: ${partial} -> ${full}`);
  await details.click();
  await page.waitForTimeout(80);
  const closing = await page.locator(`[id="${id}"]`).evaluate(el => el.getBoundingClientRect().height);
  assert.ok(closing > 0 && closing < full);
  await page.waitForTimeout(600);
  assert.equal(await page.locator(`[id="${id}"]`).evaluate(el => el.getBoundingClientRect().height), 0);
  result.samples.expansion = { partial, full, closing };
  result.checks.push("Founder details have measured intermediate opening and closing heights");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("http://localhost:80/", { waitUntil: "networkidle" });
  await page.locator('[data-testid="button-menu-open"]').click();
  await page.waitForTimeout(800);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(80);
  assert.equal(await page.getByRole("dialog").count(), 1);
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).overflow), "hidden");
  await page.screenshot({ path: new URL("menu-closing.png", output).pathname });
  await page.waitForTimeout(800);
  assert.equal(await page.getByRole("dialog").count(), 0);
  assert.notEqual(await page.evaluate(() => getComputedStyle(document.documentElement).overflow), "hidden");
  result.checks.push("Menu stays present and scroll-locked during closing, then unlocks");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("http://localhost:80/", { waitUntil: "networkidle" });
  await page.getByRole("tab").nth(2).click();
  assert.equal(await read('[data-testid="img-theme"]', "objectPosition"), end);
  await wall.scrollIntoViewIfNeeded();
  await page.mouse.move(200, 300);
  assert.equal(Number(await read('[data-testid="wall-light"]', "opacity")), 0);
  assert.match(await read('[data-testid="wall-frame"]', "clipPath"), /^inset\(0%(?:\s+0%){0,3}\)$/);
  result.checks.push("Reduced motion switches chapters immediately and disables wall lighting/reveal");
  assert.deepEqual(errors, []);
  result.passed = true;
} catch (error) {
  result.passed = false;
  result.failure = error.stack;
  process.exitCode = 1;
} finally {
  await writeFile(new URL("report.json", output), JSON.stringify(result, null, 2));
  console.log(JSON.stringify(result, null, 2));
  await browser.close();
}
