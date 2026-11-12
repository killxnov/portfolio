import sharp from "sharp";
import { readFile, writeFile, mkdir } from "node:fs/promises";

await mkdir("qa/diff", { recursive: true });
const matrix = JSON.parse(await readFile("qa/comparison-matrix.json", "utf8"));
const layout = JSON.parse(await readFile("qa/browser-matrix.json", "utf8"));
const axe = JSON.parse(await readFile("qa/accessibility.json", "utf8"));
const interactions = JSON.parse(await readFile("qa/interactions.json", "utf8"));
const routes = JSON.parse(await readFile("qa/http-results.json", "utf8"));
const consoleEvents = JSON.parse(
  await readFile("qa/production-console.json", "utf8"),
);
const results = [];
for (const width of [1920, 1440, 1366, 768, 390, 360]) {
  const reference = matrix.find(
    (x) => x.source === "reference" && x.requested.width === width,
  );
  const local = matrix.find(
    (x) => x.source === "local" && x.requested.width === width,
  );
  const a = await sharp(`qa/reference/home-${width}.jpg`)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const b = await sharp(`qa/local/home-${width}.jpg`)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  if (a.info.width !== b.info.width || a.info.height !== b.info.height)
    throw Error("Screenshot dimensions differ: " + width);
  let error = 0;
  const heat = Buffer.alloc(a.data.length);
  for (let i = 0; i < a.data.length; i += 3) {
    let pixel = 0;
    for (let c = 0; c < 3; c++) {
      const d = Math.abs(a.data[i + c] - b.data[i + c]);
      error += d;
      pixel += d;
    }
    pixel /= 3;
    heat[i] = Math.min(255, pixel * 6);
    heat[i + 1] = Math.min(255, pixel * 1.3);
    heat[i + 2] = Math.min(255, pixel * 0.3);
  }
  await sharp(heat, { raw: a.info }).png().toFile(`qa/diff/home-${width}.png`);
  if ([1440, 390].includes(width))
    await sharp({
      create: {
        width: a.info.width * 2,
        height: a.info.height,
        channels: 3,
        background: "#fff",
      },
    })
      .composite([
        { input: `qa/reference/home-${width}.jpg`, left: 0, top: 0 },
        { input: `qa/local/home-${width}.jpg`, left: a.info.width, top: 0 },
      ])
      .jpeg({ quality: 90 })
      .toFile(`qa/comparison-${width}.jpg`);
  const from = reference.hero[0],
    to = local.hero[0];
  results.push({
    width,
    height: reference.requested.height,
    delta: {
      x: to.x - from.x,
      y: to.y - from.y,
      width: to.w - from.w,
      height: to.h - from.h,
      font: parseFloat(to.size) - parseFloat(from.size),
    },
    meanAbsolutePixelError: error / a.data.length,
    screenshot: { width: a.info.width, height: a.info.height },
  });
}
await writeFile("qa/visual-metrics.json", JSON.stringify(results, null, 2));
const n = (x) => x.toFixed(3).replace(/\.?0+$/, "") || "0";
const table = results
  .map(
    (x) =>
      `| ${x.width} × ${x.height} | ${n(x.delta.x)} | ${n(x.delta.y)} | ${n(x.delta.width)} | ${n(x.delta.height)} | ${n(x.delta.font)} |`,
  )
  .join("\n");
const pixelTable = results
  .map((x) => `| ${x.width} × ${x.height} | ${n(x.meanAbsolutePixelError)} |`)
  .join("\n");
const report = `# Validação visual e técnica

## Resultado e escopo

A versão local foi comparada com a referência em seis dimensões. Foram usados screenshots com a mesma viewport, medidas de DOM/CSS via DevTools e comparação de pixels. Também foram registradas seções, menu, hover, fases de scroll, tema escuro e páginas internas. Os arquivos de evidência estão em \`qa/\`.

## Diferenças geométricas da hero

Diferença = local menos referência, em pixels CSS. As caixas não medem a identidade dos glifos nem a igualdade da imagem. A fonte alternativa continua visivelmente diferente.

| Viewport | Δ x título | Δ y título | Δ largura título | Δ altura título | Δ font-size |
| --- | --- | --- | --- | --- | --- |
${table}

Em 1440 × 900, a posição do parágrafo, sua largura de 384 px e sua altura de 92,296875 px também coincidiram com a medição da referência. Tablet e mobile mantêm pequenas diferenças de line-height no corpo. \`qa/comparison-matrix.json\` preserva os valores completos, inclusive alturas das seções.

## Comparação de imagens

- [Desktop: referência à esquerda, local à direita](qa/comparison-1440.jpg).
- [Mobile: referência à esquerda, local à direita](qa/comparison-390.jpg).
- Diferenças amplificadas: \`qa/diff/home-{largura}.png\`.
- Capturas completas: \`qa/reference/home-full-1440.jpg\` e \`qa/local/home-full-1440.jpg\`.
- Capturas de componentes: \`qa/local/section-*.jpg\`, \`menu-390.jpg\`, \`hover-insights-1440.jpg\`, \`spv-390.jpg\` e \`gallery-phase-*.jpg\`.

Erro médio absoluto RGB em escala 0–255, incluindo mídia substituída e diferenças de rasterização:

| Viewport | MAE RGB |
| --- | --- |
${pixelTable}

Esse número **não é uma porcentagem de fidelidade**. A mídia é diferente por origem/licença; o véu tem fase temporal própria; JPEG, antialiasing e a fonte também afetam o resultado. O critério geométrico deve ser lido separadamente. Captura completa não representa todos os frames de uma seção com pinning.

## Checagens finais

| Verificação | Resultado |
| --- | --- |
| Lint | passou |
| TypeScript | passou |
| Build de produção | passou; 32 entradas geradas pelo build, incluindo aliases e 404 |
| Testes HTTP | 6 testes passaram; ${routes.results.length} rotas públicas retornaram 200 |
| Links e âncoras | verificados pelo crawler HTTP |
| Layout | ${layout.length} combinações; ${layout.filter((x) => x.overflow).length} com overflow horizontal |
| Assets locais na matriz | ${layout.filter((x) => x.broken.length).length} casos com imagens quebradas; mídias/fontes também verificadas por HTTP |
| Axe em estado estável | ${axe.length} avaliações, desktop/mobile; ${axe.reduce((sum, x) => sum + x.violations.length, 0)} violações; movimento reduzido |
| Interações | ${interactions.filter((x) => x.pass).length}/${interactions.length} verificações passaram |
| Console em produção | ${consoleEvents.events.length} eventos de exceção/erro coletados; buffer não truncado |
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
`;
await writeFile("VISUAL_QA.md", report);
console.log(
  JSON.stringify(
    {
      metrics: results,
      layoutCases: layout.length,
      axeCases: axe.length,
      interactions: interactions.length,
    },
    null,
    2,
  ),
);
