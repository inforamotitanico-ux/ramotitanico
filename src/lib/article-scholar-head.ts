import type { Article } from "./articles-data";

export const JOURNAL_TITLE = "Academia Humanities Review";
export const JOURNAL_VOLUME = "1";
export const JOURNAL_ISSUE = "1";
export const PUBLICATION_YEAR = "2026";

/**
 * Apex ramotitanico.eu permanently redirects to www. Citation and canonical
 * URLs must be the final host so Google Scholar does not store a redirect.
 */
export const SITE_URL = "https://www.ramotitanico.eu";

type HeadMeta =
  | { title: string }
  | { name: string; content: string }
  | { property: string; content: string };

export type ArticleScholarHead = {
  title: string;
  description: string;
  meta: HeadMeta[];
  links: { rel: "canonical"; href: string }[];
};

function pagesOf(article: Article): { first: string; last: string } {
  const pages = article.pages.replace(/[–—]/g, "-").split("-");
  return {
    first: pages[0]?.trim() || "",
    last: pages[1]?.trim() || "",
  };
}

export function articlePdfUrl(article: Article): string {
  return new URL(article.pdf, SITE_URL).href;
}

export function articlePageUrl(article: Article): string {
  return `${SITE_URL}/articles/${article.slug}`;
}

export function getArticleScholarHead(article: Article): ArticleScholarHead {
  const pages = pagesOf(article);
  const pdfUrl = articlePdfUrl(article);
  const articleUrl = articlePageUrl(article);
  const title = `${article.title} | ${JOURNAL_TITLE}`;
  const authors = article.authors
    .split(",")
    .map((author) => author.trim())
    .filter(Boolean);

  return {
    title,
    description: article.abstract,
    links: [{ rel: "canonical", href: articleUrl }],
    meta: [
      { title },
      { name: "description", content: article.abstract },
      { name: "keywords", content: article.keywords.join(", ") },
      { name: "citation_title", content: article.title },
      ...authors.map((author) => ({ name: "citation_author", content: author })),
      { name: "citation_publication_date", content: PUBLICATION_YEAR },
      { name: "citation_journal_title", content: JOURNAL_TITLE },
      { name: "citation_volume", content: JOURNAL_VOLUME },
      { name: "citation_issue", content: JOURNAL_ISSUE },
      { name: "citation_firstpage", content: pages.first },
      { name: "citation_lastpage", content: pages.last },
      { name: "citation_pdf_url", content: pdfUrl },
      { property: "og:type", content: "article" },
      { property: "og:title", content: article.title },
      { property: "og:description", content: article.abstract },
      { property: "og:url", content: articleUrl },
    ],
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Meta/link tags written into the initial HTML response for one article. */
export function renderArticleHeadTags(article: Article): string {
  const head = getArticleScholarHead(article);
  const lines: string[] = [`<title>${escapeHtml(head.title)}</title>`];

  for (const item of head.meta) {
    if ("title" in item) continue;
    if ("name" in item) {
      lines.push(
        `<meta name="${escapeHtml(item.name)}" content="${escapeHtml(item.content)}" data-ssr="1" />`,
      );
      continue;
    }
    lines.push(
      `<meta property="${escapeHtml(item.property)}" content="${escapeHtml(item.content)}" data-ssr="1" />`,
    );
  }

  for (const link of head.links) {
    lines.push(`<link rel="${link.rel}" href="${escapeHtml(link.href)}" />`);
  }

  return lines.join("\n    ");
}

/**
 * Copy of the SPA shell with this article's title, description, and Google
 * Scholar tags present before any JavaScript runs.
 */
export function injectArticleHead(html: string, article: Article): string {
  let next = html.replace(/<title>[\s\S]*?<\/title>\s*/i, "");
  next = next.replace(/<meta\s+[^>]*name=["']description["'][^>]*>\s*/i, "");

  const block = `<!-- google-scholar-meta:${article.slug} -->\n    ${renderArticleHeadTags(article)}\n    `;
  return next.replace("</head>", `${block}</head>`);
}
