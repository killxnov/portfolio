> Historical audit from before the screenshot corrections. For the current 3D assets, layout fixes and validation, see [FIDELITY_CORRECTIONS.md](FIDELITY_CORRECTIONS.md). Previous descriptions of image relief, gallery photography and SVG cubes are superseded.

# Validação visual e técnica

## Resultado e escopo

A versão local foi comparada com a referência em seis dimensões. Foram usados screenshots com a mesma viewport, medidas de DOM/CSS via DevTools e comparação de pixels. Também foram registradas seções, menu, hover, fases de scroll, tema escuro e páginas internas. Os arquivos de evidência estão em `qa/`.

## Diferenças geométricas da hero

Diferença = local menos referência, em pixels CSS. As caixas não medem a identidade dos glifos nem a igualdade da imagem. A fonte alternativa continua visivelmente diferente.

| Viewport | Δ x título | Δ y título | Δ largura título | Δ altura título | Δ font-size |
| --- | --- | --- | --- | --- | --- |
| 1920 × 1080 | 0 | 0 | 7.806 | 0 | 0 |
| 1440 × 900 | 0 | 0 | 0.942 | 0 | 0 |
| 1366 × 768 | 0 | 0 | 5.561 | 0 | 0 |
| 768 × 1024 | 0 | 0 | 0 | 0 | 0 |
| 390 × 844 | 0 | 0 | 0 | 0 | 0.002 |
| 360 × 800 | 0 | 0 | 0 | 0 | -0.003 |

Em 1440 × 900, a posição do parágrafo, sua largura de 384 px e sua altura de 92,296875 px também coincidiram com a medição da referência. Tablet e mobile mantêm pequenas diferenças de line-height no corpo. `qa/comparison-matrix.json` preserva os valores completos, inclusive alturas das seções.

## Comparação de imagens

- [Desktop: referência à esquerda, local à direita](qa/comparison-1440.jpg).
- [Mobile: referência à esquerda, local à direita](qa/comparison-390.jpg).
- Diferenças amplificadas: `qa/diff/home-{largura}.png`.
- Capturas completas: `qa/reference/home-full-1440.jpg` e `qa/local/home-full-1440.jpg`.
- Capturas de componentes: `qa/local/section-*.jpg`, `menu-390.jpg`, `hover-insights-1440.jpg`, `spv-390.jpg` e `gallery-phase-*.jpg`.

Erro médio absoluto RGB em escala 0–255, incluindo mídia substituída e diferenças de rasterização:

| Viewport | MAE RGB |
| --- | --- |
| 1920 × 1080 | 18.237 |
| 1440 × 900 | 18.507 |
| 1366 × 768 | 17.931 |
| 768 × 1024 | 23.323 |
| 390 × 844 | 27.174 |
| 360 × 800 | 26.562 |

Esse número **não é uma porcentagem de fidelidade**. A mídia é diferente por origem/licença; o véu tem fase temporal própria; JPEG, antialiasing e a fonte também afetam o resultado. O critério geométrico deve ser lido separadamente. Captura completa não representa todos os frames de uma seção com pinning.

## Checagens finais

| Verificação | Resultado |
| --- | --- |
| Lint | passou |
| TypeScript | passou |
| Build de produção | passou; 32 entradas geradas pelo build, incluindo aliases e 404 |
| Testes HTTP | 6 testes passaram; 28 rotas públicas retornaram 200 |
| Links e âncoras | verificados pelo crawler HTTP |
| Layout | 54 combinações; 0 com overflow horizontal |
| Assets locais na matriz | 0 casos com imagens quebradas; mídias/fontes também verificadas por HTTP |
| Axe em estado estável | 18 avaliações, desktop/mobile; 0 violações; movimento reduzido |
| Interações | 16/16 verificações passaram |
| Console em produção | 0 eventos de exceção/erro coletados; buffer não truncado |
| WebGL | canvas pronto e gl.getError() = 0 observado |
| Dependências de produção | npm audit --omit=dev: zero vulnerabilidades reportadas |

O axe cobriu nove páginas representativas em 1440 e 390 px, usando os critérios WCAG 2 A/AA, WCAG 2.1 AA e best practices disponíveis no pacote. O modo normal inclui contrastes transitórios das máscaras e do preenchimento por scroll; a aprovação estável não comprova conformidade de todos os frames. Não houve avaliação por leitor de tela humano ou aparelho físico.

## Correções realizadas

1. Compensação da diferença de largura de Inter no título principal.
2. Uso da largura de conteúdo, excluindo a barra de rolagem, para paddings e escalas.
3. Ajuste de posição em laptops baixos e altura da composição mobile.
4. Quebras equilibradas, espaçamento do índice editorial e compressão tipográfica localizada para a fonte alternativa.
5. Correção de overflow na grade da Platform em 360 px, sem remover dados importantes.
6. Atributo ARIA inválido removido; texto animado mantém uma versão acessível única.
7. Contraste das notas/avisos/retorno ao topo e diferenciação dos links legais corrigidos.
8. Persistência de tema, teclado dos papéis e dos rádios, foco e Escape validados.
9. Header muda de contraste sobre galeria escura e rodapé.
10. Identificação de scroll suave adicionada ao HTML conforme diagnóstico do runtime Next.

## Diferenças ainda existentes

- Busto, foto, desenho dos glifos e wordmark não são idênticos ao original.
- O shader implementa relevo por imagem; não é uma simulação da malha/tecido original.
- A referência altera a altura da galeria durante a inicialização. A implementação reserva uma extensão estável; não há prova de igualdade do percurso total em todas as dimensões.
- O reveal local dos statements não replica exatamente o view timeline nem seu reverse; o movimento do wordmark/footer e o pulso do cursor são parciais.
- O SPV usa SVG próprio em vez do canvas tridimensional original.
- Páginas editoriais e legais têm textos próprios, portanto alturas e comprimentos diferem. Platform mantém exemplos públicos locais sem serviço real.
- A comparação não comprova todas as combinações de navegador, GPU, toque e preferência de sistema.

Não foram feitos commits, push ou publicação. O resultado está pronto para revisão local e não é apresentado como equivalência integral comprovada.
