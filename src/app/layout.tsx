import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header, Footer } from "@/components/layout";
import { Motion } from "@/components/motion";
import "./globals.css";

const sans = localFont({
  src: "../../public/fonts/inter-latin.woff2",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});
const mono = localFont({
  src: "../../public/fonts/plex-mono-latin.woff2",
  variable: "--font-mono",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Daniel Batista dos Santos — Portfólio",
    template: "%s | Daniel Batista",
  },
  description:
    "Portfólio de Daniel Batista dos Santos, desenvolvedor de Viamão, RS. Projetos web e sistemas conectados.",
};

const themeScript = `try{var t=localStorage.getItem('daniel-portfolio-theme')||'light';document.documentElement.dataset.theme=t==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):t}catch{}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${sans.variable} ${mono.variable}`}>
        <a className="skip-link" href="#content">Pular para o conteúdo</a>
        <Header />
        <main id="content" tabIndex={-1}>{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
