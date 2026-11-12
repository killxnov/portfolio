> Historical audit from before the screenshot corrections. For the current 3D assets, layout fixes and validation, see [FIDELITY_CORRECTIONS.md](FIDELITY_CORRECTIONS.md). Previous descriptions of image relief, gallery photography and SVG cubes are superseded.

# Auditoria da referência

Referência: [paligan.com](https://www.paligan.com/). Inspeção em 8 e 10 de novembro de 2026. A implementação é um estudo local independente.

## Método e evidências

Foram usados DOM, estilos computados, Chrome DevTools Protocol (`DOM.enable`, `DOM.querySelector`, `CSS.enable`, `CSS.getComputedStyleForNode`, `Runtime.evaluate`, inspeção de animações e eventos), locators Playwright expostos pelo navegador e capturas desktop/mobile. Nenhum bundle JavaScript proprietário foi incorporado.

- `qa/reference/matrix.json`: primeira medição das seis dimensões.
- `qa/comparison-matrix.json`: medições comparáveis da hero, referência e implementação.
- `qa/reference/section-details.json`: medidas adicionais das seções e do índice editorial.
- `qa/reference/animations.json`: timings e keyframes observados via DevTools.
- `qa/reference/articles-index.json`: título, categoria e seções dos 14 artigos visitados.
- Demais JSONs em `qa/reference/`: Platform, Insights, artigo, Glossary e documentos legais.

## Páginas visitadas

Home; `/platform`; `/insights`; `/glossary`; `/legal`; `/legal/privacy`; `/legal/cookies`; os 14 artigos listados em `articles-index.json`. Links de categoria foram identificados na referência. O portal privado não foi acessado nem reconstruído.

## Tokens observados

| Item | Referência |
| --- | --- |
| Fundo claro / texto | `#fff` / `#0a0a0a` |
| Texto secundário / metadados | `#525252` / `#737373` |
| Acento claro / hover | `#4145c5` / `#3236a3` |
| Fundo escuro / acento | `#1a1a1a` / `#fd9968` |
| Fundo da hero clara | `#f5f5f5` |
| Tipografia | Söhne: 300, 400, 500; Söhne Mono: 400 |
| Container em 1440 | 1400 px incluindo padding, centralizado |
| Padding em 1440 | 96 px |
| Grade | 12 colunas; gap 24 px |
| Header | fixo, 72 px de altura |
| Corpo em 1440 | 19 px / 30,78 px |
| Statement em 1440 | 47,6425 px / 53,3596 px; peso 500; tracking −1,42928 px |
| Metadados | 13 px / 18,2 px |
| Curvas | `cubic-bezier(.16,1,.3,1)`, `cubic-bezier(.33,1,.68,1)` e linear, conforme efeito |

Os valores de viewport incluem a barra de rolagem. A área de conteúdo em um viewport de 1440 px era de 1425 px. Essa distinção explica deslocamentos de aproximadamente 1 px em dispositivos menores e foi aplicada na calibração local.

## Hero

Título em duas linhas, segunda recuada; azul no tema claro e pêssego no escuro. Busto à direita em desktop e entre título e texto no mobile. Notas monoespaçadas no alto esquerdo em telas altas; linha horizontal em laptops baixos; grade de duas colunas abaixo do texto no mobile. Canvas com iluminação e distorção do tecido, não um vídeo.

| Viewport | Título: fonte / altura | Posição x / y |
| --- | --- | --- |
| 1920 × 1080 | 267,84 / 460,6875 px | 115,1875 / 309,65625 px |
| 1440 × 900 | 220,875 / 379,875 px | 96 / 260,046875 px |
| 1366 × 768 | 190,464 / 327,59375 px | 92,625 / 212,1875 px |
| 768 × 1024 | 112,95 / 194,25 px | 51,625 / 112 px |
| 390 × 844 | 82,9673 / 142,6875 px | 25,703125 / 112 px |
| 360 × 800 | 76,1538 / 130,96875 px | 24 / 112 px |

## Seções e interações

1. **What we do:** label à esquerda; statement e corpo deslocados três colunas. Três blocos numerados com divisores. Em mobile, dois blocos na primeira linha e o terceiro ocupando a largura.
2. **Galeria:** título grande, camadas e duas emendas verticais; revelação da escultura e ambiente; segundo texto sobre a imagem. Há pinning e mudança de extensão durante a inicialização. Foram observadas alturas de 1458 px antes da estabilização e aproximadamente 4028 px após a montagem da sequência em desktop. Esses estados não devem ser confundidos com uma medida única garantida.
3. **Philosophy:** statement seguido de argumento grande e leve, com preenchimento das palavras durante a rolagem.
4. **How we invest:** descrição editorial; canvas SPV com manager central e três alvos; etapas Source, Structure e Execute. Mobile exibe uma etapa de cada vez durante o progresso.
5. **Insights:** matéria principal e quatro linhas; índice colorido, categoria/data; preview escuro acompanhando o ponteiro, observado em desktop; link para o arquivo completo.
6. **Work with us:** duas colunas, Founders e Co-investors; divisão vertical em desktop, empilhamento em mobile.
7. **Footer:** notice, cartão escuro, slogan, email, navegação, wordmark muito grande, legais, seleção de tema e retorno ao topo.

Menu mobile: painel à direita, faixa escurecida à esquerda, primários grandes, secundários menores, Legal expansível, portal na base e botão de fechamento. A estrutura foi reproduzida com foco controlado e Escape.

## Páginas internas

Platform tem hero editorial e seis áreas: Roles, Investors, Security, Connectivity, Built in house e Demo, com exemplos de dados fictícios. Insights apresenta 14 artigos e seis categorias. Artigos usam metadados laterais, título, coluna de leitura e sumário. Glossary usa alfabeto e agrupamento por letra. Legal usa metadados, navegação entre documentos e seções numeradas.

## Diferenças deliberadas ou não comprovadas

Fontes comerciais substituídas por fontes abertas. Fotos e busto substituídos por recursos independentes/licenciados. Logotipo e wordmark aproximados em SVG/texto próprios. Textos longos substituídos por textos próprios. Shader de véu e diagrama SPV aproximados, sem equivalência física comprovada. Não foram inspecionadas sessões privadas nem dispositivos físicos de toque; as dimensões mobile foram emuladas.
