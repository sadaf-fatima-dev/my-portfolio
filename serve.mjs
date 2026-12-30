#!/usr/bin/env node
/**
 * Zero-dependency local preview server for the portfolio.
 * Usage: node serve.mjs [port]    (default: 4173, or PORT env variable)
 */
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || process.argv[2] || 4173);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".apk": "application/vnd.android.package-archive"
};

const send = (res, status, body, type = "text/plain; charset=utf-8") => {
  res.writeHead(status, {
    "Content-Type": type,
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  res.end(body);
};

const server = http.createServer(async (req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    return send(res, 405, "Method Not Allowed");
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    return send(res, 400, "Bad Request");
  }

  const relative = pathname.replace(/^\/+/, "");
  let filePath = path.resolve(ROOT, relative);

  if (filePath !== ROOT && !filePath.startsWith(ROOT + path.sep)) {
    return send(res, 403, "Forbidden");
  }

  try {
    let info = await stat(filePath);
    if (info.isDirectory()) {
      // Keep relative links working by serving directories with a trailing slash.
      if (!pathname.endsWith("/")) {
        res.writeHead(301, { Location: pathname + "/" + new URL(req.url, "http://localhost").search });
        return res.end();
      }
      filePath = path.join(filePath, "index.html");
      info = await stat(filePath);
    }
    if (!info.isFile()) throw Object.assign(new Error("Not a file"), { code: "ENOENT" });

    const body = await readFile(filePath);
    const type = MIME[path.extname(filePath).toLowerCase()] || "application/octet-stream";
    res.writeHead(200, {
      "Content-Type": type,
      "Content-Length": body.length,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff"
    });
    res.end(req.method === "HEAD" ? undefined : body);
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "ENOTDIR") {
      try {
        const notFound = await readFile(path.join(ROOT, "404.html"));
        res.writeHead(404, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
        return res.end(req.method === "HEAD" ? undefined : notFound);
      } catch {
        return send(res, 404, "Not Found");
      }
    }
    console.error(error);
    return send(res, 500, "Internal Server Error");
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Portfolio preview running at http://127.0.0.1:${PORT}/`);
  console.log("Press Ctrl+C to stop.");
});
