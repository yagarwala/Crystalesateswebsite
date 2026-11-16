import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";

const output = new URL("../../generated-artifacts/crystal-review/", import.meta.url);
await mkdir(output, { recursive: true });
const base = process.env.REVIEW_BASE_URL || "http://localhost:80";
const browser = await chromium.launch({
  executablePath: "/repl/tools/bin/chromium",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const errors = [];
const report = { layouts: [], interactions: [], imageSizes: [], errors };
const routes = ["/", "/about/", "/approach/", "/founders/", "/private-access/", "/contact/", "/landowners/", "/faq/", "/privacy/"];
const expectStatic404 = process.env.REVIEW_EXPECT_STATIC_404 === "1";
const widths = process.env.REVIEW_WIDTHS
  ? process.env.REVIEW_WIDTHS.split(",").map(Number)
  : [360, 390, 768, 1024, 1440, 1920];
const context = await browser.newContext();
const page = await context.newPage();
let expectingNotFoundDocument = false;
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error") {
    if (expectingNotFoundDocument && message.text().includes("status of 404 (Not Found)")) return;
    errors.push(message.text());
  }
});

async function settle() {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1100);
}

try {
  for (const width of widths) {
    const height = width < 768 ? 844 : width === 1024 ? 700 : 960;
    await page.setViewportSize({ width, height });
    for (const route of routes) {
      const response = await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
      assert.equal(response.status(), 200, `${route} direct visit`);
      await settle();
      assert.equal(await page.locator("h1").count(), 1, `${route}: one primary heading`);
      if (route !== "/") {
        assert.equal(
          await page.locator('link[rel="canonical"]').getAttribute("href"),
          `https://crystalestates.us${route}`,
          `${route}: absolute trailing-slash canonical`,
        );
        assert.equal(await page.locator('meta[property="og:url"]').getAttribute("content"), `https://crystalestates.us${route}`);
      }
      if (route === "/privacy/") {
        assert.equal(await page.locator('meta[name="robots"]').getAttribute("content"), "noindex, follow");
        assert.ok((await page.locator("main").innerText()).includes("Draft for legal review. This policy has not yet been finalised and may change."));
        assert.ok((await page.locator("main").innerText()).includes("Last updated: November 2026 (draft)"));
      }
      if (route === "/faq/") {
        assert.equal(await page.locator("main details").count(), 11);
        const graph = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
        const faqData = graph["@graph"].find((entry) => entry["@type"] === "FAQPage");
        assert.equal(faqData.mainEntity.length, 11, "FAQPage JSON-LD includes every displayed question");
        assert.ok((await page.locator("main").innerText()).includes("Are any homes available now?"));
      }
      if (route === "/landowners/") {
        assert.ok((await page.locator("main").innerText()).includes("A partnership, not a purchase."));
        assert.equal(await page.getByTestId("form-landowner").count(), 1);
        assert.ok(await page.getByLabel("Location of land (city/county)").count());
        assert.ok(await page.getByLabel("Approximate size").count());
        assert.ok(await page.getByTestId("form-landowner-submit").isVisible());
        assert.ok((await page.locator("main").innerText()).includes("admin@crystalestates.us"));
      }
      if (route === "/private-access/") {
        assert.equal(await page.getByTestId("form-private-access").count(), 1);
        assert.ok(await page.getByLabel("City").count());
        assert.ok(await page.getByLabel("What draws you to a retreat in Southern California?").count());
        assert.ok(await page.getByTestId("form-private-access-submit").isVisible());
      }
      const publicText = await page.locator("main").innerText();
      assert.ok(!/Elevation sketch|Architectural study|Brand study|An entrepreneur since twelve|BIM|digital twin/iu.test(publicText), `${route}: retired captions and biography absent`);
      assert.equal(await page.locator("figcaption").count(), 0, `${route}: no empty caption strips`);
      if (route === "/") {
        assert.equal((await page.locator('[data-testid="text-hero-eyebrow"]').innerText()).trim(), "Design - Led Real Estate Developers based in California");
        assert.ok(publicText.includes("Exceptional Places.") && publicText.includes("Effortless Living."));
        assert.equal(
          await page.getByTestId("text-industry-experience").getAttribute("aria-label"),
          "5+ years of combined team experience",
        );
        const founderNames = await page.locator('[data-testid^="card-home-founder-"] h3').allInnerTexts();
        assert.deepEqual(founderNames, ["Yuvraj Agarwala", "Oliver Spina"]);
        assert.equal(await page.getByTestId("link-linkedin-yuvraj").getAttribute("href"), "https://www.linkedin.com/in/yuvraj-agarwala-b376572a5/");
        assert.equal(await page.locator('[data-testid="link-hero-philosophy"]').getAttribute("href"), "/about/");
        assert.equal(await page.locator('[data-testid="link-hero-contact"]').getAttribute("href"), "/contact/");
        const heroHeight = await page.locator(".home-hero").evaluate((el) => el.getBoundingClientRect().height);
        assert.ok(heroHeight >= height - 1, `Full-bleed hero covers the opening viewport at ${width}`);
        const heroPosition = await page.locator('[data-testid="img-home-hero"]').evaluate((el) => getComputedStyle(el).objectPosition);
        if (width < 768) assert.equal(heroPosition, "45% 50%", "Mobile hero keeps the architecture-focused crop");
        const headerColor = await page.locator("header").evaluate((el) => getComputedStyle(el).backgroundColor);
        assert.ok(headerColor === "rgba(0, 0, 0, 0)" || headerColor === "transparent", "Home header overlays the hero transparently");
        await page.evaluate(() => {
          document.documentElement.style.scrollBehavior = "auto";
          window.scrollTo(0, 720);
        });
        await page.waitForFunction(
          () => getComputedStyle(document.querySelector("header")).backgroundColor === "rgb(22, 53, 47)",
          null,
          { timeout: 1000 },
        );
        await page.evaluate(() => {
          window.scrollTo(0, 0);
          document.documentElement.style.removeProperty("scroll-behavior");
        });
        await page.waitForFunction(
          () => ["rgba(0, 0, 0, 0)", "transparent"].includes(getComputedStyle(document.querySelector("header")).backgroundColor),
          null,
          { timeout: 1000 },
        );
        assert.ok(publicText.includes("Yuvraj brings experience across real estate, construction technology and development strategy. His work spans Clancy Global, real estate investment platform ALT DRX, and his family’s real estate business in India, where he has contributed to structuring acquisitions and development joint ventures."));
      }
      if (route === "/founders/") {
        const founderCards = page.locator('main [data-testid^="card-founder-"]');
        const founderNames = await founderCards.locator("h2").allInnerTexts();
        assert.deepEqual(founderNames, ["Yuvraj Agarwala", "Oliver Spina"]);
        assert.ok((await page.getByTestId("card-founder-yuvraj").innerText()).includes("01 · Co-founder"));
        assert.ok((await page.getByTestId("card-founder-oliver").innerText()).includes("02 · Co-founder"));
        assert.equal(await page.getByTestId("link-linkedin-yuvraj").getAttribute("href"), "https://www.linkedin.com/in/yuvraj-agarwala-b376572a5/");
        assert.ok(publicText.includes("Yuvraj’s experience spans construction technology, real estate investment and development strategy. At Clancy Global, a construction technology firm, he worked directly with the founder across business strategy, financial modelling, valuations and investor research. At ALT DRX, a fractional real estate investment platform, he contributed to growth initiatives and explored financing partnerships with financial institutions. Through his family’s real estate business in India, he has worked on structuring property acquisitions and development joint ventures. He brings this perspective to Crystal Estates with a focus on thoughtful development, disciplined commercial decisions and lasting partnerships."));
      } else if (route !== "/") {
        assert.equal(
          await page.locator("header").evaluate((el) => getComputedStyle(el).backgroundColor),
          "rgb(22, 53, 47)",
          `${route}: internal-page header remains green`,
        );
      }
      assert.ok(await page.locator("header img").count(), `${route}: original logo`);
      const internalHrefs = await page.locator('a[href^="/"]').evaluateAll((links) =>
        links.map((link) => link.getAttribute("href")),
      );
      for (const href of internalHrefs) {
        const path = href.split("?")[0];
        assert.ok(path === "/" || path.endsWith("/"), `${route}: internal URL uses a trailing slash (${href})`);
      }
      assert.ok(
        (await page.locator('header a[href="/landowners/"]').count()) > 0,
        `${route}: Landowners appears in primary navigation`,
      );
      assert.ok((await page.locator('footer a[href="/faq/"]').count()) > 0, `${route}: FAQ appears in footer`);
      assert.ok((await page.locator('footer a[href="/privacy/"]').count()) > 0, `${route}: Privacy appears in footer`);
      if (route === "/") {
        const ctas = await page.locator('[data-testid^="link-hero-"]').evaluateAll((links) =>
          links.map((link) => ({ text: link.textContent, bottom: link.getBoundingClientRect().bottom, viewport: innerHeight })),
        );
        for (const cta of ctas) assert.ok(cta.bottom <= cta.viewport, `Hero action visible at ${width}: ${cta.text}`);
      }
      // Scroll through the actual page so lazy images and scroll-linked states run.
      const total = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < total; y += Math.floor(height * 0.75)) {
        await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
        await page.waitForTimeout(90);
      }
      await page.waitForTimeout(600);
      const data = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > innerWidth + 1,
        images: [...document.images].map((image) => ({
          src: new URL(image.currentSrc || image.src).pathname,
          loaded: image.complete && image.naturalWidth > 0,
          natural: [image.naturalWidth, image.naturalHeight],
          rendered: [Math.round(image.getBoundingClientRect().width), Math.round(image.getBoundingClientRect().height)],
        })),
        emails: [...document.querySelectorAll('a[href^="mailto:"]')].map((link) => link.getAttribute("href")),
      }));
      assert.ok(!data.overflow, `${route} at ${width}: horizontal overflow`);
      for (const image of data.images) {
        assert.ok(image.loaded, `${route} at ${width}: image ${image.src} loaded`);
        assert.ok(!/pavilion/i.test(image.src), `${route} at ${width}: retired pavilion image not used`);
      }
      const imagePaths = data.images.map((image) => image.src);
      const hasImage = (name) => imagePaths.some((src) => src.includes(name));
      if (route === "/") {
        assert.ok(hasImage("california-fullbleed-hero.webp"), `Home hero uses the supplied full-bleed asset at ${width}`);
        assert.ok(hasImage("live-oak-path"), `Home Place image loads at ${width}`);
      }
      if (route === "/about/") {
        assert.ok(hasImage("dappled-courtyard-chairs"), `About courtyard image loads at ${width}`);
        assert.ok(hasImage("live-oak-path"), `About landscape image loads at ${width}`);
      }
      if (route === "/approach/") assert.ok(hasImage("limestone-pivot-door"), `Approach material image loads at ${width}`);
      if (route === "/private-access/") assert.ok(hasImage("cedar-garden-gate"), `Private Access image loads at ${width}`);
      if (route === "/" || route === "/founders/") {
        assert.ok(data.emails.some((href) => href.toLowerCase() === "mailto:oliver@crystalestates.us"));
        assert.ok(data.emails.some((href) => href.toLowerCase() === "mailto:yuvraj@crystalestates.us"));
      }
      report.layouts.push({ route, width, height, overflow: data.overflow, images: data.images.length });
      if (width === 1440 || width === 390) {
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        await page.waitForTimeout(700);
        const name = `${route === "/" ? "home" : route.slice(1).replaceAll("/", "")}-${width}`;
        await page.screenshot({ path: new URL(`${name}-first.png`, output).pathname });
        await page.screenshot({ path: new URL(`${name}-full.png`, output).pathname, fullPage: true });
      }
      if (route === "/" && (width === 1920 || width === 390)) {
        report.imageSizes.push({ width, images: data.images });
      }
    }
  }
  const noJsContext = await browser.newContext({ javaScriptEnabled: false });
  const noJsPage = await noJsContext.newPage();
  await noJsPage.goto(`${base}/faq/`, { waitUntil: "networkidle" });
  assert.equal(await noJsPage.locator("main details").count(), 11, "FAQ answers remain available with JavaScript disabled");
  assert.ok((await noJsPage.locator("main").textContent()).includes("We are building Crystal Estates around joint ventures."));
  await noJsPage.goto(`${base}/approach/`, { waitUntil: "networkidle" });
  assert.ok(await noJsPage.locator("#stage-1").isVisible(), "Collapsed approach details are visible without JavaScript");
  assert.ok((await noJsPage.locator("#stage-1").innerText()).includes("Digital modelling"));
  await noJsPage.goto(`${base}/founders/`, { waitUntil: "networkidle" });
  const collapsedBioId = await noJsPage.locator('button[data-testid^="button-readmore-"]').first().getAttribute("aria-controls");
  assert.ok(collapsedBioId);
  assert.ok(await noJsPage.locator(`#${collapsedBioId}`).isVisible(), "Collapsed founder details are visible without JavaScript");
  assert.ok((await noJsPage.locator(`#${collapsedBioId}`).innerText()).toLowerCase().includes("focus"));
  await noJsPage.goto(`${base}/contact/`, { waitUntil: "networkidle" });
  assert.ok(await noJsPage.getByLabel("Name").count(), "Form fields are present in static HTML");
  await noJsContext.close();
  report.interactions.push("FAQ, collapsed approach/founder details and contact fields remain readable without JavaScript");

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${base}/`);
  await settle();
  const tabs = page.getByRole("tab");
  assert.equal(await tabs.count(), 3);
  await tabs.nth(0).scrollIntoViewIfNeeded();
  await tabs.nth(0).focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(await tabs.nth(1).getAttribute("aria-selected"), "true");
  await page.keyboard.press("End");
  assert.equal(await tabs.nth(2).getAttribute("aria-selected"), "true");
  const expectedThemeImages = ["live-oak-path.webp", "limestone-pivot-door.webp", "dappled-courtyard-chairs.webp"];
  const selectedImages = [];
  for (let i = 0; i < 3; i++) {
    await tabs.nth(i).click();
    const image = page.locator('[data-testid="img-theme"]').last();
    await page.waitForFunction((filename) => {
      const current = document.querySelectorAll('[data-testid="img-theme"]');
      const incoming = current[current.length - 1];
      return incoming?.getAttribute("src")?.includes(filename);
    }, expectedThemeImages[i]);
    await image.evaluate((el) => el.decode());
    await page.waitForTimeout(380);
    selectedImages.push(await page.locator('[data-testid="img-theme"]').getAttribute("src"));
  }
  assert.equal(new Set(selectedImages).size, 3, "Each consideration tab has a different image");
  assert.ok(expectedThemeImages.every((name) => selectedImages.some((src) => src.includes(name))));
  report.interactions.push("Chapter selection: three distinct photographs, click, arrow keys and End");

  await page.goto(`${base}/approach`);
  await settle();
  const stages = page.locator("main button[aria-expanded]");
  assert.equal(await stages.count(), 5);
  for (let i = 0; i < 5; i++) {
    if ((await stages.nth(i).getAttribute("aria-expanded")) === "true") await stages.nth(i).click();
    await stages.nth(i).click();
    assert.equal(await stages.nth(i).getAttribute("aria-expanded"), "true");
    await page.waitForTimeout(650);
    const panel = stages.nth(i);
    await panel.click();
    assert.equal(await panel.getAttribute("aria-expanded"), "false");
    await page.waitForTimeout(650);
  }
  report.interactions.push("Five approach stages expand and collapse");

  await page.goto(`${base}/founders`);
  await settle();
  const bios = page.locator("main button[aria-expanded]");
  assert.equal(await bios.count(), 2);
  for (let i = 0; i < 2; i++) {
    await bios.nth(i).click();
    assert.equal(await bios.nth(i).getAttribute("aria-expanded"), "true");
    await page.waitForTimeout(650);
    await bios.nth(i).click();
    assert.equal(await bios.nth(i).getAttribute("aria-expanded"), "false");
  }
  report.interactions.push("Both founder biographies expand and collapse");

  await page.goto(`${base}/contact/?purpose=broker`);
  await settle();
  const contactForm = page.getByTestId("form-contact");
  const purposeSelect = page.getByLabel("Purpose");
  assert.equal(await purposeSelect.inputValue(), "broker", "Contact purpose query preselects the form");
  assert.ok((await page.getByTestId("text-purpose-context").innerText()).includes("Brokers often know a place"));
  assert.equal(await page.locator("form").count(), 1, "Contact page renders a live form");
  assert.ok(await page.locator('a[href="mailto:admin@crystalestates.us"]').count(), "Company inbox remains visible");
  for (const purpose of ["land", "investment", "architecture", "construction", "broker", "residences", "other"]) {
    await purposeSelect.selectOption(purpose);
    assert.equal(await purposeSelect.inputValue(), purpose);
  }
  await page.getByTestId("form-contact-submit").click();
  assert.ok(await page.locator("#form-contact-name-error").isVisible(), "Inline required-field messages appear");
  if (process.env.REVIEW_SKIP_API_SUBMIT !== "1") {
    await page.getByLabel("Name").fill("Test Submission");
    await page.getByLabel("Email").fill("test@example.com");
    await purposeSelect.selectOption("other");
    await page.getByLabel("Message").fill("Automated development test; please ignore.");
    await page.waitForTimeout(3_200);
    await page.getByTestId("form-contact-submit").click();
    await page.waitForSelector('[data-testid="form-contact-success"]', { timeout: 10_000 });
    assert.ok((await page.getByTestId("form-contact-success").innerText()).includes("Thank you. We read every note ourselves and will reply personally."));
    assert.equal(await contactForm.count(), 0, "Success replaces the form");
    report.interactions.push("Contact purpose selector, validation and successful database submission");
  } else {
    report.interactions.push("Contact purpose selector and validation (API submission skipped)");
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${base}/`);
  await settle();
  const menuOpen = page.locator('[data-testid="button-menu-open"]');
  await menuOpen.click();
  await page.waitForTimeout(700);
  assert.equal(await menuOpen.getAttribute("aria-expanded"), "true");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(800);
  assert.equal(await menuOpen.getAttribute("aria-expanded"), "false");
  assert.equal(await menuOpen.evaluate((element) => document.activeElement === element), true);
  assert.ok(await page.evaluate(() => getComputedStyle(document.documentElement).overflow !== "hidden"));
  await menuOpen.click();
  await page.waitForTimeout(700);
  const dialog = page.getByRole("dialog");
  const menuLinks = dialog.locator("a,button");
  await menuLinks.last().focus();
  await page.keyboard.press("Tab");
  assert.equal(await menuLinks.first().evaluate((element) => document.activeElement === element), true);
  await dialog.getByRole("link", { name: "Founders", exact: false }).click();
  await page.waitForTimeout(1000);
  assert.ok(page.url().endsWith("/founders/"));
  assert.ok(await page.evaluate(() => getComputedStyle(document.documentElement).overflow !== "hidden"));
  report.interactions.push("Mobile menu: Escape, focus restoration/trap, navigation and scroll unlock");

  expectingNotFoundDocument = expectStatic404;
  const notFoundResponse = await page.goto(`${base}/not-a-page`);
  expectingNotFoundDocument = false;
  if (expectStatic404) assert.equal(notFoundResponse?.status(), 404, "Unknown static routes return a real 404 status");
  else assert.ok(notFoundResponse?.ok(), "Development preview responds with the app shell");
  assert.ok(await page.getByRole("heading", { level: 1 }).innerText());
  report.interactions.push("Graceful unknown route");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${base}/`);
  await settle();
  assert.ok(await page.locator("h1").isVisible());
  await page.screenshot({ path: new URL("home-reduced-motion.png", output).pathname });
  report.interactions.push("Reduced-motion static hero is visible");

  const touchContext = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const touchPage = await touchContext.newPage();
  await touchPage.goto(`${base}/`, { waitUntil: "networkidle" });
  await touchPage.getByRole("tab").nth(1).tap();
  assert.equal(await touchPage.getByRole("tab").nth(1).getAttribute("aria-selected"), "true");
  await touchPage.waitForFunction(() => document.querySelector('[data-testid="img-theme"]')?.getAttribute("src")?.includes("limestone-pivot-door.webp"));
  await touchPage.locator('[data-testid="button-menu-open"]').tap();
  await touchPage.waitForTimeout(700);
  await touchPage.locator('[data-testid="button-menu-close"]').tap();
  await touchPage.waitForTimeout(800);
  assert.equal(await touchPage.locator('[data-testid="button-menu-open"]').getAttribute("aria-expanded"), "false");
  await touchContext.close();
  report.interactions.push("Touch: chapter selection and menu open/close");
  assert.equal(errors.length, 0, `Browser errors: ${errors.join("; ")}`);
  report.passed = true;
} catch (error) {
  report.passed = false;
  report.failure = error.stack;
  process.exitCode = 1;
} finally {
  await writeFile(new URL("report.json", output), JSON.stringify(report, null, 2));
  await browser.close();
  console.log(JSON.stringify(report, null, 2));
}
