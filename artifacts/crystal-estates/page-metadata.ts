import type { Plugin } from "vite";
import {
  FAQ_ITEMS,
  renderSeoHead,
  resolveSeoPageKey,
  SEO_PAGES,
  type SeoPageKey,
} from "./src/lib/seo-data";

const SEO_HEAD_BLOCK = /<!-- CRYSTAL_SEO_HEAD_START -->[\s\S]*?<!-- CRYSTAL_SEO_HEAD_END -->/;
const FAQ_FALLBACK_BLOCK = /<!-- CRYSTAL_FAQ_FALLBACK_START -->[\s\S]*?<!-- CRYSTAL_FAQ_FALLBACK_END -->/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderFaqFallback(): string {
  const questions = FAQ_ITEMS.map((item) => {
    const phraseIndex = item.linkText && item.linkHref ? item.answer.indexOf(item.linkText) : -1;
    const answer =
      phraseIndex >= 0 && item.linkText && item.linkHref
        ? `${escapeHtml(item.answer.slice(0, phraseIndex))}<a href="${escapeHtml(item.linkHref)}">${escapeHtml(item.linkText)}</a>${escapeHtml(item.answer.slice(phraseIndex + item.linkText.length))}`
        : escapeHtml(item.answer);
    return `<details class="faq-item border-t border-patina/20 py-6"><summary class="cursor-pointer font-display text-[1.45rem] leading-snug text-patina">${escapeHtml(item.question)}</summary><p class="mt-4 max-w-3xl text-[1rem] leading-[1.8] text-ink/75">${answer}</p></details>`;
  }).join("");

  return `<noscript><main class="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-14"><p class="eyebrow text-gold-deep">FAQ</p><h1 class="mt-5 font-display text-[clamp(2.5rem,6.6vw,5.9rem)] font-light leading-[1.02] text-patina">Questions, answered plainly.</h1><div class="faq-list mt-12 max-w-4xl">${questions}</div></main></noscript>`;
}

function applyMetadata(html: string, page: SeoPageKey): string {
  if (!SEO_HEAD_BLOCK.test(html)) {
    throw new Error("Crystal Estates SEO head markers are missing from index.html.");
  }
  if (!FAQ_FALLBACK_BLOCK.test(html)) {
    throw new Error("Crystal Estates FAQ fallback markers are missing from index.html.");
  }
  return html
    .replace(SEO_HEAD_BLOCK, () => renderSeoHead(page))
    .replace(FAQ_FALLBACK_BLOCK, () => `<!-- CRYSTAL_FAQ_FALLBACK_START -->${page === "faq" ? renderFaqFallback() : ""}<!-- CRYSTAL_FAQ_FALLBACK_END -->`);
}

/** Page metadata and structured data are emitted before crawlers need JavaScript. */
export function pageMetadata(): Plugin {
  return {
    name: "crystal-page-metadata",
    transformIndexHtml: {
      order: "post",
      handler(html, context) {
        const requestPath = (context.originalUrl || context.path || "/").split("?")[0];
        return applyMetadata(html, resolveSeoPageKey(requestPath));
      },
    },
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        const shell = bundle["index.html"];
        if (!shell || shell.type !== "asset") return;

        const shellHtml =
          typeof shell.source === "string"
            ? shell.source
            : new TextDecoder().decode(shell.source);
        const homeHtml = applyMetadata(shellHtml, "home");
        shell.source = homeHtml;

        for (const [pageKey, page] of Object.entries(SEO_PAGES) as [SeoPageKey, (typeof SEO_PAGES)[SeoPageKey]][]) {
          if (!page.path || pageKey === "home" || pageKey === "not-found") continue;
          this.emitFile({
            type: "asset",
            fileName: `${page.path.slice(1)}index.html`,
            source: applyMetadata(homeHtml, pageKey),
          });
        }

        this.emitFile({
          type: "asset",
          fileName: "404.html",
          source: applyMetadata(homeHtml, "not-found"),
        });
      },
    },
  };
}
