"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export function Motion() {
  const pathname = usePathname();
  useEffect(() => {
    function resolveLegacyAnchor() {
      if (pathname !== "/") return;
      const aliases: Record<string, string> = {
        "what-we-do": "sobre-mim", philosophy: "formacao",
        "how-we-invest": "como-trabalho", insights: "projetos",
        "work-with-us": "contato", top: "topo",
      };
      const id = aliases[location.hash.slice(1)];
      const section = id && document.getElementById(id);
      if (!section) return;
      history.replaceState(history.state, "", location.pathname + location.search + "#" + id);
      section.scrollIntoView({ behavior: "instant" });
    }
    resolveLegacyAnchor();
    window.addEventListener("hashchange", resolveLegacyAnchor);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const reveals = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal"),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.12 },
    );
    reveals.forEach((el) => observer.observe(el));
    const hero = document.querySelector<HTMLElement>(".hero");
    const gallery = document.querySelector<HTMLElement>(".gallery");
    const diagram = document.querySelector<HTMLElement>(".spv-scroll");
    const footer = document.querySelector<HTMLElement>(".footer-card");
    const words = Array.from(
      document.querySelectorAll<HTMLElement>(".scrub-word"),
    );
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    function paint() {
      frame = 0;
      const h = window.innerHeight;
      for (const element of reveals) {
        if (element.getBoundingClientRect().top < h * 0.88)
          element.classList.add("is-visible");
      }
      if (pathname === "/") {
        const sections = [
          "sobre-mim",
          "formacao",
          "como-trabalho",
          "projetos",
        ];
        let active = "";
        for (const id of sections) {
          const section = document.getElementById(id);
          if (section && section.getBoundingClientRect().top < h * 0.4)
            active = id;
        }
        document
          .querySelectorAll<HTMLAnchorElement>(".desktop-nav a")
          .forEach((a) => {
            a.dataset.active = String(
              active !== "" &&
                (a.hash === `#${active}` ||
                  (active === "projetos" && a.pathname === "/insights")),
            );
          });
      }
      document.documentElement.style.setProperty(
        "--viewport-width",
        document.documentElement.clientWidth + "px",
      );
      document.documentElement.classList.toggle(
        "has-scrolled",
        window.scrollY > 80,
      );
      const galleryRect = gallery?.getBoundingClientRect();
      const galleryProgress = galleryRect
        ? clamp(-galleryRect.top / (galleryRect.height - h))
        : 0;
      const footerRect = footer?.getBoundingClientRect();
      document.documentElement.classList.toggle(
        "over-gallery",
        !!galleryRect &&
          galleryRect.top < 0 &&
          galleryRect.bottom > 72 &&
          (reduced.matches || galleryProgress > 0.42),
      );
      document.documentElement.classList.toggle(
        "over-footer",
        !!footerRect && footerRect.top < 0 && footerRect.bottom > 72,
      );
      if (hero) {
        const p = clamp(window.scrollY / hero.offsetHeight);
        hero.style.setProperty("--hero-progress", String(p));
      }
      if (reduced.matches) return;
      if (gallery) {
        const r = gallery.getBoundingClientRect();
        gallery.style.setProperty(
          "--gallery-progress",
          String(clamp(-r.top / (r.height - h))),
        );
      }
      if (diagram) {
        const r = diagram.getBoundingClientRect();
        const progress = clamp(-r.top / (r.height - h));
        diagram.style.setProperty("--spv-progress", String(progress));
        diagram.dataset.step = String(Math.min(2, Math.floor(progress * 3)));
      }
      for (const word of words) {
        const r = word.getBoundingClientRect();
        const p = clamp((h * 0.78 - r.top) / (h * 0.28));
        word.style.opacity = String(0.18 + 0.82 * p);
      }
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    reduced.addEventListener("change", queue);
    queue();
    return () => {
      window.removeEventListener("hashchange", resolveLegacyAnchor);
      observer.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      reduced.removeEventListener("change", queue);
    };
  }, [pathname]);
  return null;
}
