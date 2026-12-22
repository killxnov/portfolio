"use client";

import { useEffect, useRef } from "react";

export function ProjectIndex({ sections }: { sections: { id: string; heading: string }[] }) {
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const index = nav.current!;
    const entries = Array.from(index.querySelectorAll("a")).map(link => ({
      link, section: document.getElementById(link.hash.slice(1))!,
    }));
    let frame = 0;
    function paint() {
      frame = 0;
      const marker = Math.max(201, Math.min(innerHeight * .32, 300),
        matchMedia("(max-width: 600px)").matches ? 74 + index.offsetHeight : 0);
      const bounds = entries.map(({ section }) => section.getBoundingClientRect());
      let current = 0;
      for (let i = 1; i < bounds.length; i++) {
        if (bounds[i].top <= marker) current = i;
      }
      entries.forEach(({ link }, i) => {
        if (i !== current) {
          link.removeAttribute("aria-current");
          return;
        }
        const rect = bounds[i];
        const progress = Math.min(1, Math.max(0, (marker - rect.top) / Math.max(1, rect.height)));
        link.setAttribute("aria-current", "location");
        link.style.setProperty("--read", String(progress));
      });
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    const resize = new ResizeObserver(queue);
    resize.observe(index.closest("article")!);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    paint();
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(frame);
    };
  }, [sections]);

  return (
    <nav ref={nav} className="toc mono project-index" aria-label="Conteúdo do projeto">
      <p>Neste projeto</p>
      <div>
        {sections.map(({ id, heading }, i) => (
          <a key={id} className="progress-link" href={`#${id}`}>
            {String(i + 1).padStart(2, "0")} &nbsp; {heading}
          </a>
        ))}
      </div>
    </nav>
  );
}
