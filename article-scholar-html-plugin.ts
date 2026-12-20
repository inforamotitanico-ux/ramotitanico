import fs from "node:fs";
import path from "node:path";
import type { Connect, Plugin, PreviewServer, ViteDevServer } from "vite";
import { articles } from "./src/lib/articles-data";
import { injectArticleHead } from "./src/lib/article-scholar-head";

function articleSlugFromUrl(url: string | undefined): string | null {
  if (!url) return null;
  let pathname = url.split("?")[0] ?? "";
  try {
    pathname = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  const match = pathname.match(/^\/articles\/([^/]+)\/?$/);
  if (!match) return null;
  const slug = match[1].endsWith(".html") ? match[1].slice(0, -5) : match[1];
  if (!slug || slug === "index") return null;
  return slug;
}

function isDocumentRequest(req: Connect.IncomingMessage): boolean {
  if (req.method !== "GET" && req.method !== "HEAD") return false;
  const accept = req.headers.accept ?? "";
  if (!accept) return true;
  return accept.includes("text/html") || accept.includes("*/*");
}

function sendHtml(
  res: Connect.ServerResponse,
  html: string,
  method: string | undefined,
) {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache");
  res.end(method === "HEAD" ? undefined : html);
}

function attachArticleHtmlMiddleware(
  server: ViteDevServer | PreviewServer,
  resolveHtml: (slug: string, url: string) => Promise<string | null>,
) {
  server.middlewares.use((req, res, next) => {
    if (!isDocumentRequest(req)) return next();
    const slug = articleSlugFromUrl(req.url);
    if (!slug) return next();
    if (!articles.some((article) => article.slug === slug)) return next();

    resolveHtml(slug, req.url ?? "/")
      .then((html) => {
        if (!html) {
          next();
          return;
        }
        sendHtml(res, html, req.method);
      })
      .catch(next);
  });
}

/**
 * Google Scholar reads the raw HTML response and does not run the SPA.
 * This writes one static HTML file per article (and serves the same HTML in
 * dev/preview) so citation_* tags are in the document before JavaScript.
 */
export function articleScholarHtmlPlugin(): Plugin {
  return {
    name: "article-scholar-html",
    configureServer(server) {
      attachArticleHtmlMiddleware(server, async (slug, url) => {
        const article = articles.find((item) => item.slug === slug);
        if (!article) return null;
        const raw = fs.readFileSync(path.resolve("index.html"), "utf8");
        const injected = injectArticleHead(raw, article);
        return server.transformIndexHtml(url, injected);
      });
    },
    configurePreviewServer(server) {
      attachArticleHtmlMiddleware(server, async (slug) => {
        const file = path.resolve("dist", "articles", slug, "index.html");
        if (!fs.existsSync(file)) return null;
        return fs.readFileSync(file, "utf8");
      });
    },
    closeBundle() {
      const distDir = path.resolve("dist");
      const indexPath = path.join(distDir, "index.html");
      if (!fs.existsSync(indexPath)) return;

      const template = fs.readFileSync(indexPath, "utf8");
      for (const article of articles) {
        const pdfFile = path.resolve("public", article.pdf.replace(/^\//, ""));
        if (!fs.existsSync(pdfFile)) {
          console.warn(
            `[article-scholar-html] PDF missing for ${article.slug}: ${article.pdf}`,
          );
        }

        const html = injectArticleHead(template, article);
        if (!html.includes("citation_pdf_url")) {
          throw new Error(
            `[article-scholar-html] citation_pdf_url missing for ${article.slug}`,
          );
        }

        const dir = path.join(distDir, "articles", article.slug);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), html, "utf8");
      }

      console.log(
        `[article-scholar-html] wrote ${articles.length} article HTML files with Google Scholar meta`,
      );
    },
  };
}
