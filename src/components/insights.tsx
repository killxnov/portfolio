import Link from "next/link";
import articles from "@/data/articles.json";
import { HoverPreview } from "./hover-preview";
export { articles };
export function categorySlug(category: string) {
  return category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");
}
export function ArticleFeature({
  article = articles[0],
  heading = "h3",
}: {
  article?: (typeof articles)[number];
  heading?: "h2" | "h3";
}) {
  const Heading = heading;
  return (
    <article className="feature">
      <div className="article-meta mono">
        <Link href={`/insights/category/${categorySlug(article.category)}`}>
          {article.category}
        </Link>
        <span>{article.date}</span>
        <span>
          {article.minutes
            ? `${article.minutes} min`
            : article.url
              ? article.url.replace(/^https?:\/\//, "").replace(/\/$/, "")
              : article.repository
                ? "GitHub"
                : "Projeto"}
        </span>
      </div>
      <Heading className="feature-title">
        <Link href={`/insights/${article.slug}`}>{article.title}</Link>
      </Heading>
      <p className="feature-lead">{article.description}</p>
    </article>
  );
}
export function ArticleIndex({
  limit = articles.length,
  items = articles.slice(1),
  preview = false,
}: {
  limit?: number;
  items?: typeof articles;
  preview?: boolean;
}) {
  return (
    <ol className="article-index">
      {items.slice(0, limit - 1).map((a) => (
        <HoverPreview
          key={a.slug}
          category={a.category}
          description={a.description}
          enabled={preview}
        >
          <Link className="article-row" href={`/insights/${a.slug}`}>
            <span className="mono index-number">
              {String(articles.indexOf(a) + 1).padStart(2, "0")}
              <span className="row-category">{a.category}</span>
            </span>
            <div>
              <h3>{a.title}</h3>
              <p className="row-description">{a.description}</p>
            </div>
            <span className="mono row-date">
              {a.date}
              <span className="row-category">{a.minutes ? `${a.minutes} min` : a.repository ? "GitHub" : a.slug === "xsm" ? "RTSP" : "Acesso restrito"}</span>
            </span>
          </Link>
        </HoverPreview>
      ))}
    </ol>
  );
}
export function CategoryNav({ selected = "all" }: { selected?: string }) {
  const cats = [...new Set(articles.map((a) => a.category))];
  return (
    <nav className="category-nav mono" aria-label="Filtrar projetos por categoria">
      <Link
        href="/insights"
        aria-current={selected === "all" ? "page" : undefined}
      >
        Todos {articles.length}
      </Link>
      {cats.map((cat) => (
        <Link
          key={cat}
          href={`/insights/category/${categorySlug(cat)}`}
          aria-current={selected === categorySlug(cat) ? "page" : undefined}
        >
          {cat} {articles.filter((a) => a.category === cat).length}
        </Link>
      ))}
    </nav>
  );
}
export function InsightsPage({ category }: { category?: string }) {
  const filtered = category
    ? articles.filter((a) => categorySlug(a.category) === category)
    : articles;
  return (
    <>
      <div id="topo" />
      <div className="insights-hero">
        <h1 className="page-title">
          {category ? filtered[0]?.category : "Projetos"}
        </h1>
        <p className="mono" style={{ marginTop: 32 }}>
          {filtered.length} projetos &nbsp; Sites, aplicações web e soluções digitais.
        </p>
        <CategoryNav selected={category} />
      </div>
      <div className="insights-body">
        <ArticleFeature article={filtered[0]} heading="h2" />
        <ArticleIndex items={filtered.slice(1)} limit={filtered.length} />
      </div>
    </>
  );
}
