
import { createFileRoute, Link } from "@tanstack/react-router";
import { articles } from "@/lib/articles-data";

const JOURNAL_TITLE = "Academia Humanities Review";
const JOURNAL_VOLUME = "1";
const JOURNAL_ISSUE = "1";
const PUBLICATION_YEAR = "2026";
const SITE_URL = "https://ramotitanico.eu";

export const Route = createFileRoute("/articles/$slug")({
  loader: ({ params }) => {
    return articles.find((article) => article.slug === params.slug);
  },

  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Article Not Found — Ramotitanico" }],
      };
    }

    const article = loaderData;
    const pages = article.pages.replace(/[–—]/g, "-").split("-");
    const pdfUrl = new URL(article.pdf, SITE_URL).href;
    const articleUrl = `${SITE_URL}/articles/${article.slug}`;

    return {
      meta: [
        { title: `${article.title} | ${JOURNAL_TITLE}` },
        {
          name: "description",
          content: article.abstract,
        },
        {
          name: "keywords",
          content: article.keywords.join(", "),
        },

        // Google Scholar metadata
        { name: "citation_title", content: article.title },

        ...article.authors.split(",").map((author) => ({
          name: "citation_author",
          content: author.trim(),
        })),

        {
          name: "citation_publication_date",
          content: PUBLICATION_YEAR,
        },
        {
          name: "citation_journal_title",
          content: JOURNAL_TITLE,
        },
        {
          name: "citation_volume",
          content: JOURNAL_VOLUME,
        },
        {
          name: "citation_issue",
          content: JOURNAL_ISSUE,
        },
        {
          name: "citation_firstpage",
          content: pages[0]?.trim() || "",
        },
        {
          name: "citation_lastpage",
          content: pages[1]?.trim() || "",
        },
        {
          name: "citation_pdf_url",
          content: pdfUrl,
        },

        // Open Graph metadata
        { property: "og:type", content: "article" },
        { property: "og:title", content: article.title },
        { property: "og:description", content: article.abstract },
        { property: "og:url", content: articleUrl },
      ],
      links: [
        {
          rel: "canonical",
          href: articleUrl,
        },
      ],
    };
  },

  component: ArticlePage,
});

function ArticlePage() {
  const article = Route.useLoaderData();
  console.log("PDF URL:", article?.pdf);

  if (!article) {
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-3xl font-bold text-primary">
          Article Not Found
        </h1>
        <p className="mt-4 text-muted-foreground">
          The article you are looking for does not exist.
        </p>
        <Link
          to="/current-issue"
          className="mt-6 inline-block text-primary underline"
        >
          Back to Current Issue
        </Link>
      </div>
    );
  }

  return (
    <article className="container-page py-16">
      <div className="mx-auto max-w-4xl">

        <Link
          to="/current-issue"
          className="text-sm font-medium text-primary hover:underline"
        >
          ← Back to Current Issue
        </Link>

        <div className="mt-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            {JOURNAL_TITLE}
          </p>

          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-foreground md:text-4xl">
            {article.title}
          </h1>

          <div className="mt-6 space-y-2 text-sm text-muted-foreground">
            <p>
              <strong>Authors:</strong> {article.authors}
            </p>
            <p>
              <strong>Publication Year:</strong> {PUBLICATION_YEAR}
            </p>
            <p>
              <strong>Volume:</strong> {JOURNAL_VOLUME}, Issue {JOURNAL_ISSUE}
            </p>
            <p>
              <strong>Pages:</strong> {article.pages}
            </p>
          </div>
        </div>

        <hr className="my-10 border-border" />

        <section>
          <h2 className="text-2xl font-bold text-primary">
            Abstract
          </h2>

          <p className="mt-5 text-base leading-8 text-muted-foreground">
            {article.abstract}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-primary">
            Keywords
          </h2>

          <div className="mt-4 flex flex-wrap gap-2">
            {article.keywords.map((keyword) => (
              <span
                key={keyword}
                className="rounded-full bg-primary/10 px-4 py-2 text-sm text-primary"
              >
                {keyword}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-border bg-card p-6">
          <h2 className="text-xl font-bold text-primary">
            Full Article
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Read or download the complete research paper in PDF format.
          </p>

          <a
            href={article.pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Read / Download PDF
          </a>
        </section>

      </div>
    </article>
  );
}
