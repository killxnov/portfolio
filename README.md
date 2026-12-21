# Daniel Batista — Portfólio

Portfólio pessoal de Daniel Batista dos Santos, desenvolvedor de Viamão, RS e estudante de Análise e Desenvolvimento de Sistemas (ADS) pela PUCRS Online. O site documenta projetos, decisões de implementação e tecnologias utilizadas.

[Portfólio publicado](https://dwyaport.vercel.app/) · [GitHub](https://github.com/killxnov) · [LinkedIn](https://www.linkedin.com/in/bdans/)

## Projetos em destaque

| Projeto | Classificação | Tecnologias e propósito |
| --- | --- | --- |
| [dwya.lat](https://dwya.lat) | Autoral principal | Plataforma de identidade digital com React, Vite, Express e Supabase. |
| [RBM Saneamento](https://rbm-saneamento.vercel.app) | Cliente | Site Next.js com solicitação de orçamento, ViaCEP e WhatsApp. |
| Rubem do Saneamento | Em desenvolvimento | Portal político com login, cadastro e acesso restrito. Supabase e JWS fazem parte da arquitetura planejada. |
| [NeroLeague](https://github.com/killxnov/neroleague) | Autoral | Aplicação desktop e interface web com comunicação em tempo real. |
| XSM | Autoral | Monitor de câmeras IP em Electron, Python e OpenCV. |
| [Maranata Auto Center](https://github.com/killxnov/Maranata-Auto-Center) | Estudo | Site institucional responsivo em Next.js. |
| [Rotelli Massas](https://github.com/killxnov/rotelli-massas) | Estudo | Catálogo e carrinho com integração ao WhatsApp. |
| [Cafeteria](https://github.com/killxnov/cafeteria) | Estudo | Landing page em HTML, CSS e JavaScript. |

![Prévia da página inicial do dwya.lat](public/images/projects/dwya.png)

## Implementação

O portfólio usa Next.js (App Router), React, TypeScript, GSAP, Three.js e fontes locais. Os cases ficam em `src/data/articles.json`, com páginas e filtros de categoria gerados a partir desses dados. Utilizo Git, GitHub e Vercel no fluxo de trabalho, além de ChatGPT e Codex como ferramentas de apoio à pesquisa, documentação e revisão técnica.

## O que está no site

- Apresentação e links para GitHub, Instagram e LinkedIn.
- Seções Sobre mim, Formação, Como trabalho, Projetos e Entre em contato.
- Prévia e página de detalhes para cada projeto, com descrição, tecnologias e link de acesso quando disponível.
- Alternância entre tema claro e escuro.
- Layout responsivo para diferentes tamanhos de tela.

## Executar localmente

Requisito: Node.js 22 ou superior.

```bash
npm install
npm run dev
```

Abra http://127.0.0.1:3000.

## Comandos

```bash
npm run lint
npm run typecheck
npm run build
npm test
```

`npm start` inicia a versão de produção após `npm run build`.
