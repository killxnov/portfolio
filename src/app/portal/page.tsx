import { TextLink } from "@/components/ui";
export const metadata = { title: "Contato" };
export default function Page() {
  return (
    <div className="container portal-demo" id="topo">
      <p className="mono">Contato</p>
      <h1>Vamos conversar.</h1>
      <p className="body-copy">Daniel Batista dos Santos · Desenvolvedor de Viamão, RS.</p>
      <p className="body-copy">E-mail: danielbatistads89@gmail.com<br />WhatsApp: (51) 99522-5470</p>
      <TextLink href="mailto:danielbatistads89@gmail.com">Enviar e-mail</TextLink>
      <TextLink href="https://github.com/killxnov">Ver projetos no GitHub</TextLink>
    </div>
  );
}
