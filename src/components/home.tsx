import Link from "next/link";
import Image from "next/image";
import { Section, SpecGrid, TextLink } from "./ui";
import { ArticleFeature, ArticleIndex } from "./insights";
import { EdgeGlow } from "./edge-glow";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-glow" aria-hidden="true" />
      <h1 id="hero-heading" className="hero-title">
        <span className="hero-line">
          <span>daniel</span>
        </span>
        <span className="hero-line">
          <span>batista</span>
        </span>
      </h1>
      <div className="hero-keywords" aria-label="Tecnologias e áreas de atuação">
        <div className="hero-keywords-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div className="hero-keywords-group" key={copy}>
              {["Front-end", "Back-end", "React", "Next.js", "TypeScript", "Node.js", "APIs", "Interfaces"].map((word) => (
                <span className="hero-keyword" key={word}>{word}</span>
              ))}
            </div>
          ))}
        </div>
        <span className="sr-only">Front-end, back-end, React, Next.js, TypeScript, Node.js, APIs e interfaces.</span>
      </div>
      <nav className="hero-notes hero-socials" aria-label="Redes sociais">
        <a href="https://github.com/killxnov" target="_blank" rel="noreferrer" aria-label="GitHub">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.5 1.3 15 3.1a13.4 13.4 0 0 0-7 0C5.5 1.3 4.3 1.6 4.3 1.6a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.6V22" /></svg>
        </a>
        <a href="https://www.instagram.com/blxodied/" target="_blank" rel="noreferrer" aria-label="Instagram">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>
        </a>
        <a href="https://www.linkedin.com/in/bdans/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9v10M5 5v.01M10 19v-6a4 4 0 0 1 8 0v6M10 9v10" /></svg>
        </a>
      </nav>
    </section>
  );
}
export function Gallery() {
  return (
    <section className="gallery" aria-label="Projetos e processo">
      <div className="gallery-pin">
        <div className="gallery-image">
        </div>
        <p className="gallery-line gallery-line--front container">
          Ideias que saem do papel
        </p>
        <p className="gallery-line gallery-line--back container">
          com tecnologia, cuidado
          <br />
          e atenção aos detalhes.
        </p>
        <div className="gallery-seam gallery-seam--one" />
        <div className="gallery-seam gallery-seam--two" />
      </div>
    </section>
  );
}
const steps = [
  [
    "Planejar",
    "Entendo o contexto e defino o que realmente precisa ser resolvido.",
  ],
  [
    "Construir",
    "Transformo requisitos em experiências funcionais, claras e responsivas.",
  ],
  [
    "Entregar",
    "Integro serviços, refino os fluxos e preparo o projeto para uso real.",
  ],
];
const featuredProjects = [
  { letter: "A", name: "dwya.lat", slug: "dwya", image: "/images/projects/dwya.png" },
  { letter: "B", name: "RBM Saneamento", slug: "rbm-saneamento", image: "/images/projects/rbm.webp" },
  { letter: "C", name: "Maranata Auto Center", slug: "maranata-auto-center", image: "/images/projects/maranata.webp" },
];
export function SPVDiagram() {
  return (
    <div
      className="spv-scroll"
      role="figure"
      aria-label="Meu processo: entender o contexto, desenvolver uma solução clara e prepará-la para uso real."
    >
      <div className="spv-pin">
        <div className="spv-manager mono">
          Daniel Batista <span>Desenvolvedor</span>
        </div>
        <div className="spv-art">
          {featuredProjects.map((project) => (
            <Link
              className="spv-preview"
              href={`/insights/${project.slug}`}
              key={project.slug}
              aria-label={project.name}
            >
              <Image
                src={project.image}
                alt={`Prévia do site ${project.name}`}
                fill
                sizes="(max-width: 900px) 30vw, 420px"
              />
            </Link>
          ))}
        </div>
        <div className="spv-labels mono">
          {featuredProjects.map((project) => (
            <p key={project.slug}>
              Projeto {project.letter}
              <span>{project.name}</span>
            </p>
          ))}
        </div>
        <ol className="spv-steps container">
          {steps.map(([title, body], i) => (
            <li key={title}>
              <p className="mono">
                <span>{String(i + 1).padStart(2, "0")}</span>
                {title}
              </p>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
export function Home() {
  const argument =
    "Cursando Análise e Desenvolvimento de Sistemas (ADS) e Mobile Full Stack — PUCRS Online.";
  return (
    <>
      <div id="top" />
      <EdgeGlow />
      <Hero />
      <Section
        id="what-we-do"
        number="01"
        title="Sobre mim"
        statement="Sou Daniel Batista dos Santos, tenho 22 anos e moro em Viamão, no Rio Grande do Sul."
        body="Atualmente curso Análise e Desenvolvimento de Sistemas (ADS) pela PUCRS Online. Desenvolvo projetos web e aplicações enquanto aprofundo meus conhecimentos em interfaces, APIs, autenticação e bancos de dados."
        bordered={false}
      >
        <SpecGrid
          items={[
            {
              label: "Front-end",
              title: "Interfaces web",
              body: "HTML · CSS · JavaScript · TypeScript · React · Next.js",
              technologies: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
            },
            {
              label: "Back-end",
              title: "Serviços e integrações",
              body: "JavaScript · TypeScript · Node.js · Express · Socket.IO",
              technologies: ["JavaScript", "TypeScript", "Node.js", "Express", "Socket.IO", "Python"],
            },
            {
              label: "Ferramentas",
              title: "Ecossistema de desenvolvimento",
              body: "Git · GitHub · Supabase · APIs · Vercel · ChatGPT e Codex",
            },
          ]}
        />
      </Section>
      <Gallery />
      <Section
        id="philosophy"
        number="02"
        title="Formação"
        bordered={false}
      >
        <p className="philosophy-argument full">
          <span className="sr-only">{argument}</span>
          {argument.split(" ").map((w, i) => (
            <span className="scrub-word" aria-hidden="true" key={i}>
              {w}{" "}
            </span>
          ))}
        </p>
      </Section>
      <section
        className="section section--bordered investment"
        id="how-we-invest"
      >
        <div className="container section-grid">
          <h2 className="section-label mono">
            <span>03</span>Como trabalho
          </h2>
          <p className="statement reveal">
            Da primeira conversa à entrega: decisões claras e cuidado nos detalhes.
            
          </p>
          <p className="section-body body-copy">
            Entendo o objetivo e o público, organizo as prioridades e escolho
            uma solução adequada. Desenvolvo em etapas, valido os fluxos e
            cuido do acabamento para que o resultado seja simples de usar e evoluir.
            Uso IA como apoio à pesquisa, à documentação e à revisão de código, com validação das decisões e dos resultados.
            
          </p>
        </div>
        <SPVDiagram />
      </section>
      <Section id="insights" number="04" title="Projetos">
        <div className="section-content">
          <ArticleFeature />
          <ArticleIndex limit={5} preview />
          <div className="align-right">
            <TextLink href="/insights">Todos os projetos</TextLink>
          </div>
        </div>
      </Section>
      <Section id="work-with-us" number="05" title="Entre em contato">
        <div className="contact-routes full">
          <div>
            <h3 className="mono">Vamos conversar</h3>
            <p className="contact-title">Tem um projeto em mente?</p>
            <p className="body-copy">
              Tem uma ideia ou oportunidade? Me conte o que você está criando.
            </p>
            <TextLink href="mailto:danielbatistads89@gmail.com">
              Enviar e-mail
            </TextLink>
          </div>
          <div>
            <h3 className="mono">Contato direto</h3>
            <p className="contact-title">Vamos nos conectar?</p>
            <p className="body-copy">
              Prefere conversar direto? Estou disponível por e-mail, redes sociais ou WhatsApp.
              
            </p>
            <Link className="text-link" href="https://wa.me/5551995225470" target="_blank">
              WhatsApp · (51) 99522-5470 <span>→</span>
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
