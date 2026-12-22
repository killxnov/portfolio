import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { SiGit, SiGithub, SiSupabase, SiVercel } from "react-icons/si";
import { TbApi, TbBrandOpenai, TbTerminal2 } from "react-icons/tb";

const toolIcons: Record<string, IconType> = {
  Git: SiGit, GitHub: SiGithub, Supabase: SiSupabase, APIs: TbApi,
  Vercel: SiVercel, ChatGPT: TbBrandOpenai, Codex: TbTerminal2,
};
export function Arrow({
  direction = "right",
}: {
  direction?: "right" | "up" | "diagonal";
}) {
  return (
    <svg
      className={`arrow arrow--${direction}`}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden="true"
    >
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}
export function Mark() {
  return (
    <svg
      className="brand-mark"
      width="18"
      height="26"
      viewBox="0 0 20 28"
      fill="none"
      stroke="currentColor"
      strokeWidth=".65"
      aria-hidden="true"
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M${3 + i * 0.5} ${4 + i * 0.45} C${6 + i} ${-1 + i * 0.3},${17 - i * 0.2} ${-1 + i * 0.5},${17 - i * 0.3} ${4 + i * 0.6} C${17 - i * 0.4} 11,${11 - i * 0.3} 16,${15 - i * 0.4} ${22 - i * 0.25} C${12 - i * 0.4} ${28 - i * 0.4},${1 + i * 0.3} ${27 - i * 0.5},${2 + i * 0.4} ${21 - i * 0.5} C${3 + i * 0.5} 15,${8 + i * 0.2} 10,${3 + i * 0.5} ${4 + i * 0.45}Z`}
        />
      ))}
    </svg>
  );
}
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link className="text-link" href={href}>
      {children}
      <Arrow />
    </Link>
  );
}
export function Label({
  number,
  children,
}: {
  number: string;
  children: ReactNode;
}) {
  return (
    <h2 className="section-label mono">
      <span>{number}</span>
      {children}
    </h2>
  );
}
export function Section({
  id,
  number,
  title,
  statement,
  body,
  children,
  bordered = true,
}: {
  id: string;
  number: string;
  title: string;
  statement?: string;
  body?: string;
  children?: ReactNode;
  bordered?: boolean;
}) {
  return (
    <section
      className={`section ${bordered ? "section--bordered" : ""}`}
      id={id}
    >
      <div className="container section-grid">
        <Label number={number}>{title}</Label>
        {statement && <p className="statement reveal">{statement}</p>}
        {body && <p className="section-body body-copy">{body}</p>}
        {children}
      </div>
    </section>
  );
}
export function SpecGrid({
  items,
}: {
  items: { label: string; title: string; body: string; technologies?: string[] }[];
}) {
  const technologyIcons: Record<string, string> = {
    HTML: "html5",
    CSS: "css3",
    JavaScript: "javascript",
    TypeScript: "typescript",
    React: "react",
    "Next.js": "nextdotjs",
    "Node.js": "nodedotjs",
    Express: "express",
    "Socket.IO": "socketdotio",
    Python: "python",
  };
  return (
    <dl id="tecnologias" className="spec-grid full">
      {items.map((item, i) => (
        <div className="spec" key={item.label}>
          <dt className="mono">
            <span>{String(i + 1).padStart(2, "0")}</span>
            {item.label}
          </dt>
          <dd>
            <p className="spec-title">{item.title}</p>
            {item.technologies ? (
              <div className="technology-list" aria-label={`Tecnologias de ${item.label}`}>
                {item.technologies.map((technology) => {
                  const Icon = toolIcons[technology];
                  return (
                    <span className="technology-item" key={technology}>
                      {Icon ? <Icon className="tool-icon" aria-hidden="true" /> : (
                        <Image className="technology-icon" src={`/icons/${technologyIcons[technology]}.svg`}
                          width={18} height={18} alt="" />
                      )}
                      {technology}
                    </span>
                  );
                })}
              </div>
            ) : <p className="body-copy">{item.body}</p>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
