import type { Plugin } from "vite";

const pages: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Crystal Estates · Exceptional Places. Effortless Living.",
    description: "Crystal Estates is a new design-led real estate company shaping intimate residential retreats in Southern California.",
  },
  "/about": {
    title: "About · Crystal Estates",
    description: "A design-led real estate development company with a long-term ambition to create intimate residential retreats in Southern California.",
  },
  "/approach": {
    title: "Our Approach · Crystal Estates",
    description: "Discover the principles guiding Crystal Estates: thoughtful architecture, natural context, disciplined development and lasting ownership.",
  },
  "/founders": {
    title: "Founders · Crystal Estates",
    description: "Meet Oliver Spina and Yuvraj Agarwala, co-founders of Crystal Estates, and the complementary perspectives behind the company.",
  },
  "/private-access": {
    title: "Private Access · Crystal Estates",
    description: "Our first developments are still being shaped. Express your interest in future personal introductions to Crystal Estates.",
  },
  "/contact": {
    title: "Contact · Crystal Estates",
    description: "Begin the conversation with Crystal Estates about land opportunities, partnerships, design, delivery, brokerage or future residences.",
  },
};

function applyMetadata(html: string, route: string) {
  const page = pages[route];
  if (!page) return html;
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${page.title}</title>`)
    .replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*(")/g, `$1${page.description}$2`)
    .replace(/(<meta (?:name|property)="(?:og:title|twitter:title)" content=")[^"]*(")/g, `$1${page.title}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${route}$2`);
}

/** Share crawlers receive page-specific metadata without needing JavaScript. */
export function pageMetadata(): Plugin {
  return {
    name: "crystal-page-metadata",
    transformIndexHtml: {
      order: "post",
      handler(html, context) {
        const requestPath = (context.originalUrl || context.path).split("?")[0];
        return applyMetadata(html, requestPath.replace(/\/$/, "") || "/");
      },
    },
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        const shell = bundle["index.html"];
        if (!shell || shell.type !== "asset") return;
        for (const route of Object.keys(pages).filter((path) => path !== "/")) {
          this.emitFile({
            type: "asset",
            fileName: `${route.slice(1)}/index.html`,
            source: applyMetadata(String(shell.source), route),
          });
        }
      },
    },
  };
}
