import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const publicDir = path.resolve(import.meta.dirname, "../dist/public");
const port = Number(process.env.STATIC_PREVIEW_PORT ?? 4179);

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "text/xml; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

async function isFile(filePath) {
  try {
    return (await stat(filePath)).isFile();
  } catch {
    return false;
  }
}

function resolveInsideRoot(relativePath) {
  const filePath = path.resolve(publicDir, `.${relativePath.startsWith("/") ? relativePath : `/${relativePath}`}`);
  return filePath === publicDir || filePath.startsWith(`${publicDir}${path.sep}`) ? filePath : null;
}

const server = createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let requestedPath;
  try {
    requestedPath = decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }

  let filePath = resolveInsideRoot(requestedPath);
  if (filePath && await isFile(filePath)) {
    // Serve exact files such as robots.txt, sitemap.xml and /brand/*.
  } else if (filePath) {
    const directoryIndex = resolveInsideRoot(path.posix.join(requestedPath, "index.html"));
    if (directoryIndex && await isFile(directoryIndex)) filePath = directoryIndex;
  }

  let status = 200;
  if (!filePath || !(await isFile(filePath))) {
    status = 404;
    filePath = path.join(publicDir, "404.html");
  }

  try {
    const body = await readFile(filePath);
    response.writeHead(status, {
      "Content-Type": contentTypes[path.extname(filePath).toLowerCase()] ?? "application/octet-stream",
      "Content-Length": body.length,
      "X-Content-Type-Options": "nosniff",
    });
    response.end(request.method === "HEAD" ? undefined : body);
    console.log(`${request.method} ${requestedPath} ${status}`);
  } catch (error) {
    console.error(`Failed to serve ${requestedPath}:`, error);
    response.writeHead(500).end("Static preview failed.");
  }
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Crystal Estates static preview listening on ${port}`);
});
