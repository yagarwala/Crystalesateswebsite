import type { Plugin } from "vite";
import {
  renderSeoHead,
  resolveSeoPageKey,
  SEO_PAGES,
  type SeoPageKey,
} from "./src/lib/seo-data";

const SEO_HEAD_BLOCK = /<!-- CRYSTAL_SEO_HEAD_START -->[\s\S]*?<!-- CRYSTAL_SEO_HEAD_END -->/;

function applyMetadata(html: string, page: SeoPageKey): string {
  if (!SEO_HEAD_BLOCK.test(html)) {
    throw new Error("Crystal Estates SEO head markers are missing from index.html.");
  }
  return html.replace(SEO_HEAD_BLOCK, () => renderSeoHead(page));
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
