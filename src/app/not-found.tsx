import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container portal-demo" id="topo">
      <p className="mono">404</p>
      <h1>Esta página não está aqui.</h1>
      <p className="body-copy">Volte ao portfólio para conhecer meus projetos e entrar em contato.</p>
      <Link className="text-link" href="/">Voltar ao início <span>→</span></Link>
    </div>
  );
}
