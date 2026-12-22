"use client";

import { SocialLinks } from "./social-links";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Arrow, Mark } from "./ui";

const primary = [
  ["Sobre mim", "/#what-we-do"],
  ["Formação", "/#philosophy"],
  ["Como trabalho", "/#how-we-invest"],
  ["Projetos", "/#insights"],
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [legal, setLegal] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawer.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    function keys(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
      if (e.key === "Tab") {
        const nodes = Array.from(
          document.querySelectorAll<HTMLElement>(
            "#menu a,#menu button,#menu-toggle",
          ),
        );
        const first = nodes[0];
        const last = nodes.at(-1);
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    }
    document.addEventListener("keydown", keys);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", keys);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    setLegal(false);
  };

  return (
    <>
      <div id="blurStack" aria-hidden="true">
        <div className="blur-band b0" />
        <div className="blur-band b1" />
        <div className="blur-band b2" />
        <div className="blur-band b3" />
        <div className="blur-band b4" />
        <div className="blur-band b5" />
      </div>
      <header
        className={`site-header ${path === "/" ? "site-header--home" : ""} ${open ? "is-open" : ""}`}
      >
        <Link href="/" aria-label="Daniel Batista, início" className="brand" onClick={close}>
          <Mark />
          <span>dan.</span>
        </Link>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {primary.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <Link className="portal-link" href="/#work-with-us">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="3.25" />
            <path d="M5.5 20c.5-3.4 2.7-5.2 6.5-5.2s6 1.8 6.5 5.2" />
          </svg>
          Contato
        </Link>
        <button
          ref={toggle}
          id="menu-toggle"
          className={`menu-toggle ${open ? "is-open" : ""}`}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </header>
      {open && <div className="menu-scrim" onClick={close} />}
      <div
        ref={drawer}
        className={`menu-drawer ${open ? "is-open" : ""}`}
        id="menu"
        role={open ? "dialog" : undefined}
        aria-modal={open || undefined}
        aria-label="Navegação móvel"
        inert={!open}
      >
        <nav aria-label="Navegação móvel">
          {primary.map(([label, href], i) => (
            <Link
              style={{ transitionDelay: `${i * 45}ms` }}
              onClick={close}
              key={href}
              href={href}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="menu-secondary">
          <Link onClick={close} href="/#how-we-invest">Tecnologias</Link>
          <a onClick={close} href="mailto:danielbatistads89@gmail.com">E-mail</a>
          <a onClick={close} href="https://github.com/killxnov" target="_blank" rel="noreferrer">GitHub</a>
          <button aria-expanded={legal} onClick={() => setLegal(!legal)}>Mais</button>
          {legal && (
            <div className="menu-legal">
              <a onClick={close} href="https://www.instagram.com/blxodied/" target="_blank" rel="noreferrer">Instagram</a>
              <a onClick={close} href="https://www.linkedin.com/in/bdans/" target="_blank" rel="noreferrer">LinkedIn</a>
              <a onClick={close} href="tel:+5551995225470">Telefone</a>
            </div>
          )}
        </div>
        <Link className="menu-portal" onClick={close} href="/#work-with-us">
          Contato <span aria-hidden="true">→</span>
        </Link>
      </div>
    </>
  );
}

function ThemeSwitch() {
  const [theme, setTheme] = useState("light");
  useEffect(() => {
    function sync() {
      let saved = "light";
      try {
        saved = localStorage.getItem("daniel-portfolio-theme") || "light";
      } catch {}
      setTheme(saved);
      document.documentElement.dataset.theme =
        saved === "system"
          ? matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light"
          : saved;
    }
    sync();
    const media = matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", sync);
    addEventListener("daniel-theme-change", sync);
    addEventListener("storage", sync);
    return () => {
      media.removeEventListener("change", sync);
      removeEventListener("daniel-theme-change", sync);
      removeEventListener("storage", sync);
    };
  }, []);
  function choose(value: string) {
    try {
      localStorage.setItem("daniel-portfolio-theme", value);
      dispatchEvent(new Event("daniel-theme-change"));
    } catch {
      setTheme(value);
      document.documentElement.setAttribute(
        "data-theme",
        value === "system"
          ? matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light"
          : value,
      );
    }
  }
  return (
    <div className="theme-switch" role="radiogroup" aria-label="Tema de cores">
      {[
        ["system", "Seguir tema do sistema"],
        ["light", "Tema claro"],
        ["dark", "Tema escuro"],
      ].map(([value, label]) => (
        <button
          key={value}
          role="radio"
          aria-checked={theme === value}
          aria-label={label}
          onClick={() => choose(value)}
          onKeyDown={(event) => {
            const values = ["system", "light", "dark"];
            const offset = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
            if (!offset) return;
            event.preventDefault();
            const next = values[(values.indexOf(value) + offset + 3) % 3];
            choose(next);
            event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("button")[values.indexOf(next)]?.focus();
          }}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            {value === "system" ? (
              <>
                <rect x="4" y="5" width="16" height="11" rx="2" />
                <path d="M9 20h6M12 16v4" />
              </>
            ) : value === "light" ? (
              <>
                <circle cx="12" cy="12" r="3.5" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </>
            ) : (
              <path d="M20.2 15.2A8.4 8.4 0 0 1 8.8 3.8 8.5 8.5 0 1 0 20.2 15.2Z" />
            )}
          </svg>
        </button>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-card">
        <div className="footer-top">
          <div>
            <p className="footer-tagline">Desenvolvimento web com atenção a cada detalhe.</p>

          </div>
        </div>
        <div className="footer-wordmark" aria-hidden="true">daniel</div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Daniel Batista dos Santos</p>
          <SocialLinks />
          <ThemeSwitch />
          <a href="#top" className="back-top mono">
            Voltar ao topo <Arrow direction="up" />
          </a>
        </div>
      </div>
    </footer>
  );
}
