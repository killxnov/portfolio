> Historical audit from before the screenshot corrections. For the current 3D assets, layout fixes and validation, see [FIDELITY_CORRECTIONS.md](FIDELITY_CORRECTIONS.md). Previous descriptions of image relief, gallery photography and SVG cubes are superseded.

# Relatório de implementação

## Resultado

Aplicação funcional de múltiplas rotas, com código próprio, pronta para executar localmente. Next.js App Router, React e TypeScript existentes no diretório foram preservados. Estilos específicos em CSS global; não foi adicionada uma camada Tailwind porque a reconstrução exige controle direto das medidas. Não há serviços remotos, banco de dados ou backend de autenticação.

## Organização

- `src/app`: home, Platform, Insights, artigos, categorias, Glossary, Legal, Privacy, Cookies, Portal, aliases e 404.
- `src/components/layout.tsx`: header, menu mobile, foco e tema persistente.
- `home.tsx`, `ui.tsx`: composição e módulos editoriais, contatos, galeria e diagrama.
- `motion.tsx`: progresso de scroll, revelação e cursor, com limpeza no unmount.
- `silk-surface.tsx`: shader WebGL independente, 30 fps, pausa fora da viewport e fallback.
- `insights.tsx`, `hover-preview.tsx`, `share.tsx`: arquivo, categorias, preview e cópia de link.
- `platform.tsx`: papéis, gráficos, tabelas e dados demonstrativos locais.
- `src/data`: metadados e textos próprios, glossário e avisos locais.
- `scripts/routes.test.mjs`: rastreamento HTTP das rotas e recursos.
- `qa`: medições, screenshots, diferenças, axe e resultados de interação.

## Funcionalidades verificadas

Menu mobile abre, fecha por Escape e devolve foco; navegação legal funciona; papéis mudam por clique e teclas; filtro de ano atualiza a demonstração; categorias navegam; sumário e glossário resolvem âncoras; tema persiste após reload; rádio de tema funciona por teclado; diagrama avança e reverte etapas; retorno ao topo termina em scroll zero; hover editorial mostra o preview. O portal não contém inputs ou formulário.

## Checagens

Lint, TypeScript, build de produção e testes HTTP foram executados. A validação em navegador cobriu nove páginas representativas nos seis tamanhos, totalizando 54 combinações sem overflow após correção da grade da Platform em 360 px. Não foram encontrados assets locais quebrados nessa matriz. Axe avaliou os estados estáveis com movimento reduzido. Os resultados finais e limites estão em `VISUAL_QA.md` e arquivos JSON.

`npm audit --omit=dev` retornou zero vulnerabilidades de produção. A instalação reportou oito avisos moderados na árvore de ferramentas de desenvolvimento; não foi aplicado upgrade incompatível automático. Esses avisos não são uma avaliação completa de segurança.

## Limites materiais de fidelidade

A geometria da hero foi calibrada contra medidas da referência, inclusive gutter da barra de rolagem. Isso não comprova fidelidade integral das demais áreas. A fonte alternativa mantém diferenças de desenho e quebra; o busto e a foto não são os mesmos; o shader é uma aproximação de relevo bidimensional, sem a malha tridimensional original; a galeria tem extensão própria estável, enquanto a referência muda de extensão durante a montagem; a coreografia do wordmark/rodapé não é equivalente; previews, cursor e diagramas não têm todas as trajetórias e timings comprovados.

Platform mantém a estrutura pública e controles demonstrativos; os dados são estáticos/fictícios. Não foram implementados os aplicativos nativos, integrações reais, sign-in nem ações financeiras. Os documentos legais descrevem o projeto local, sem atribuir obrigações à organização original. Artigos são versões explicativas próprias e mais curtas: comprimento e paginação divergem.

## Estado de entrega

Não foram feitos commits, push ou publicação. Execute `npm run dev` para revisão e `npm run build` seguido de `npm start` para validar produção. O critério de equivalência visual/comportamental integral ainda requer revisão humana dos limites acima; a entrega não se apresenta como uma cópia pixel a pixel comprovada de toda a experiência.
