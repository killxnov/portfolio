import Link from "next/link";
import { legalPages } from "@/data/legal";
export type LegalKey = keyof typeof legalPages;
export function LegalPage({ page }: { page: LegalKey }) {
  const data = legalPages[page];
  return (
    <>
      <div id="top" />
      <header className="editorial-hero">
        <div className="editorial-meta mono">
          <span>{data.position}</span>
          <span>Local reconstruction</span>
          <span>10 Nov 2026</span>
        </div>
        <div>
          <h1 className="editorial-title editorial-title--quiet">
            {data.title}
          </h1>
          <p className="editorial-description">{data.lead}</p>
          <nav className="legal-nav mono" aria-label="Legal documents">
            {Object.entries(legalPages).map(([key, v], i) => (
              <Link
                href={key === "legal" ? "/legal" : `/legal/${key}`}
                key={key}
                aria-current={key === page ? "page" : undefined}
              >
                {String(i + 1).padStart(2, "0")} &nbsp; {v.title}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      {data.sections.map(([id, title, body], i) => (
        <section className="editorial-row legal-row" id={id} key={id}>
          <a className="mono" href={`#${id}`}>
            {String(i + 1).padStart(2, "0")} /{" "}
            {String(data.sections.length).padStart(2, "0")}
          </a>
          <div className="editorial-content">
            <h2>{title}</h2>
            <p>{body}</p>
            {id === "use-of-content" && (
              <>
                <p>
                  <a href="/fonts/Inter-LICENSE.txt">Inter licence</a> ·{" "}
                  <a href="/fonts/Plex-LICENSE.txt">IBM Plex Mono licence</a>
                </p>
              </>
            )}
            {id === "managing" && (
              <p>
                <Link href="/legal/privacy">Privacy policy →</Link>
              </p>
            )}
          </div>
        </section>
      ))}
    </>
  );
}
