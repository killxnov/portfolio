> Historical audit from before the screenshot corrections. For current 3D assets, layout fixes and validation, see [FIDELITY_CORRECTIONS.md](FIDELITY_CORRECTIONS.md). Previous descriptions of image relief, gallery photography and SVG cubes are superseded.

# Inventário de recursos

## Recursos incorporados

| Arquivo | Finalidade / formato | Origem e direitos | Alterações |
| --- | --- | --- | --- |
| `public/fonts/inter-latin.woff2` | família sans variável, 100–900, WOFF2 | pacote `@fontsource-variable/inter`; licença OFL incluída em `Inter-LICENSE.txt` | cópia local do subconjunto Latin |
| `public/fonts/plex-mono-latin.woff2` | metadados 400, WOFF2 | pacote `@fontsource/ibm-plex-mono`; licença OFL incluída em `Plex-LICENSE.txt` | cópia local do subconjunto Latin |
| `public/images/david-bust-generated.png` | busto próprio, 1024 × 1536, PNG | gerado com a ferramenta integrada ImageGen | original gerado preservado |
| `public/images/david-bust.webp` | hero, 1024 × 1536, WebP | derivado da imagem gerada | conversão WebP, qualidade 86; shader e blur aplicados em execução |
| `public/images/david-gallery-source.jpg` | fonte da galeria, 2063 × 3095, JPEG | [Jörg Bittner Unna — “David” by Michelangelo](https://commons.wikimedia.org/wiki/File:%27David%27_by_Michelangelo_JBU0001.JPG), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | original licenciado preservado |
| `public/images/david-gallery.webp` | galeria, 1200 × 1800, WebP | mesma foto licenciada | redimensionamento, conversão WebP; crop, máscara e tratamento cromático em CSS |
| SVGs em `ui.tsx`, `home.tsx`, `platform.tsx` | marca aproximada, setas, diagrama e gráficos | desenho e código próprios | não extraídos dos SVGs proprietários |
| Shaders em `silk-surface.tsx` | iluminação aproximada de véu | implementação própria | usa a imagem gerada como mapa de relevo |

A atribuição da foto aparece no bloco da galeria e no aviso local em `/legal#use-of-content`, com origem, licença e descrição das alterações. A página Commons identifica o fotógrafo e a licença de reutilização. A escolha não implica endosso do fotógrafo ou do museu.

## Recursos apenas observados

- Söhne Buch, Kräftig, Leicht e Söhne Mono Buch: arquivos WOFF2 públicos identificados em `/_next/static/immutable/media/`; licença de redistribuição não comprovada, não incorporados.
- `/assets/images/veil-still-light.webp`, `veil-still-dark.webp`, `spv-still-light.webp`, `spv-still-dark.webp`: fallbacks identificados no DOM; não incorporados.
- Imagens `david_galleria…jpg/png`, servidas pelo otimizador Next do original: identificadas no DOM, sem licença individual comprovada, não incorporadas.
- Canvas da hero, galeria e SPV: observados; código, shaders e bundles do original não copiados.
- A página legal do original atribui “David Head” a 1d_inc sob CC BY 4.0 e a escultura da galeria a Scan The World. Esses modelos não foram baixados nem incluídos nesta entrega.
- Marca e wordmark originais: observados; usados texto e curvas próprias como aproximação local, sem autorização de publicação pública presumida.

## Prompt do recurso gerado

Modo: ferramenta integrada `image_gen.imagegen`, sem CLI/API externa. Arquivo final incorporado: `public/images/david-bust.webp`.

> Use case: product-mockup. Asset type: independent marble bust image for local reconstruction of an editorial website. Create a photorealistic studio photograph of a white marble bust of Michelangelo's public-domain David sculpture, full head with curly hair, long neck and shoulders on an oval truncated chest base. Three-quarter angle facing slightly right. Portrait 1024x1536. Entire bust centered with 7% breathing room top and bottom, occupies 85% height. Exact classical David facial proportions, furrowed brow, curls, white marble, soft natural gray shadows, strong directional softbox illumination from upper left. Seamless uniform very light gray background #f5f5f5. Strict grayscale, no text no logo no graphic. This is an independent visual substitute; no contemporary artist's work or website graphics. High clarity detailed sculpture, no veil or blur baked in; those effects will be implemented with original code.

## Texto e publicação

Os textos longos dos artigos, glossário e documentos legais são próprios. Artigos apontam para a versão oficial e sinalizam a substituição. Textos curtos de interface e títulos identificam a referência. A entrega permanece local, sem publicação ou transferência de código para repositórios remotos.
