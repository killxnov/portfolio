import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { articles, ArticleIndex, categorySlug } from "@/components/insights";
import { TextLink } from "@/components/ui";
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return {
    title: articles.find((a) => a.slug === slug)?.title || "Projeto",
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();
  const next = articles[(articles.indexOf(article) + 1) % articles.length];
  return (
    <article>
      <div id="top" />
      <header className="editorial-hero">
        <div className="editorial-meta mono">
          <Link href="/insights">Projetos</Link>
          <span>{article.date}</span>
          <Link href={`/insights/category/${categorySlug(article.category)}`}>
            {article.category}
          </Link>
        </div>
        <div>
          <h1 className="editorial-title">{article.title}</h1>
          <p className="article-local-note">
            {article.date}{" "}
            {article.url && (
              <>
                ·{" "}
                <a className="progress-link" href={article.url} target="_blank" rel="noreferrer">
                  Acessar projeto ↗
                </a>{" "}
              </>
            )}
            {article.repository && (
              <>
                ·{" "}
                <a
                  className="progress-link"
                  href={article.repository}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Ver código-fonte de ${article.title} no GitHub`}
                >
                  GitHub ↗
                </a>
              </>
            )}
          </p>
        </div>
      </header>
      <div className="editorial-body">
        <div className="editorial-row">
          <nav className="toc mono" aria-label="Conteúdo do projeto">
            <p>Neste projeto</p>
            {article.sections.map((s, i) => (
              <a className="progress-link" key={s.id} href={`#${s.id}`}>
                {String(i + 1).padStart(2, "0")} &nbsp; {s.heading}
              </a>
            ))}
          </nav>
          <div className="editorial-content">
            <p className="editorial-intro">{article.description}</p>
            {article.demo && (
              <figure className="project-demo">
                <Image
                  src={article.demo.poster}
                  width={article.demo.width}
                  height={article.demo.height}
                  alt={article.demo.alt}
                  sizes="(max-width: 600px) 100vw, 760px"
                />
                <figcaption>
                  <p className="body-copy">{article.demo.caption}</p>
                  {article.demo.animation && (
                    <a
                      className="text-link"
                      href={article.demo.animation}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Ver demonstração (GIF) <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </figcaption>
              </figure>
            )}
            {article.sections.map((s) => (
              <section key={s.id} className="article-section" id={s.id}>
                <h2>{s.heading}</h2>
                {s.paragraphs.map((p, i) => (
                  <p key={i} className="body-copy">
                    {p}
                  </p>
                ))}
              </section>
            ))}
            <div className="article-share">
              {article.url && (
                <TextLink href={article.url}>
                  {article.url.replace(/^https?:\/\//, "")}
                </TextLink>
              )}
              <TextLink href="mailto:danielbatistads89@gmail.com">
                danielbatistads89@gmail.com
              </TextLink>
            </div>
            <div className="article-next">
              <p className="mono">Próximo projeto</p>
              <h2>
                <Link href={`/insights/${next.slug}`}>{next.title}</Link>
              </h2>
              <p className="body-copy">{next.description}</p>
            </div>
            <ArticleIndex
              limit={4}
              items={articles
                .filter((a) => a.slug !== slug && a.slug !== next.slug)
                .slice(0, 3)}
            />
            <div className="align-right">
              <TextLink href="/insights">Todos os projetos</TextLink>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
