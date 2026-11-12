# Paligan — reconstrução local

Implementação independente em Next.js App Router, React e TypeScript. A referência foi inspecionada no navegador pelo Chrome DevTools Protocol, com medições de DOM/CSS, captura de estados e comparação nos seis tamanhos solicitados.

## Executar

Requisito: Node.js 22 ou superior.

```powershell
npm install
npm run dev
```

Abra [http://127.0.0.1:3000](http://127.0.0.1:3000).

Para validar a versão de produção:

```powershell
npm run lint
npm run typecheck
npm run build
npm start
```

Com o servidor iniciado, execute `npm test` em outro terminal. `QA_BASE_URL` permite testar outra origem local. O teste rastreia rotas, links, âncoras, recursos, redirecionamentos e a ausência de autenticação no portal demonstrativo.

## Entrega

- Home com as cinco seções, galeria fixa durante a rolagem, diagrama SPV e rodapé.
- Platform com quatro papéis, dados fictícios, gráficos SVG, tabela e filtro de ano.
- Insights, seis categorias e 14 rotas de artigos com sumário e navegação.
- Glossário com 24 termos e referências internas.
- Legal, Privacy e Cookies com textos próprios relativos à implementação local.
- Portal exclusivamente demonstrativo, sem campos de autenticação.
- Fontes locais, temas persistentes, teclado, movimento reduzido e fallback de imagem para o canvas.

## Precisão e limites

A revisão de 10/11 substituiu o busto gerado, a fotografia e os cubos por cenas Three.js sobre uma malha real do David, com tecido gerado por código próprio. A escala desktop agora acompanha a altura da janela. A hero usa Arial do sistema; o restante usa Inter e IBM Plex Mono. Fontes, malha e tecido são alternativas aos recursos da referência, portanto a experiência ainda não é visualmente idêntica. Consulte [FIDELITY_CORRECTIONS.md](FIDELITY_CORRECTIONS.md) para as correções e verificações desta revisão.

Os corpos dos artigos e os documentos legais foram escritos para esta reconstrução e são identificados como tal. As páginas mantêm o assunto, as rotas e a organização observada, mas os textos e comprimentos não são reproduções integrais dos originais.

Consulte [REFERENCE_AUDIT.md](REFERENCE_AUDIT.md), [ANIMATION_AUDIT.md](ANIMATION_AUDIT.md), [ASSET_MANIFEST.md](ASSET_MANIFEST.md), [VISUAL_QA.md](VISUAL_QA.md) e [IMPLEMENTATION_REPORT.md](IMPLEMENTATION_REPORT.md). As evidências estão em `qa/`.

Não foram feitos commits, push, registro de hospedagem ou publicação.
