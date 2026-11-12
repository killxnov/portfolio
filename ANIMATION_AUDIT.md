> Historical audit from before the screenshot corrections. For the current 3D assets, layout fixes and validation, see [FIDELITY_CORRECTIONS.md](FIDELITY_CORRECTIONS.md). Previous descriptions of image relief, gallery photography and SVG cubes are superseded.

# Auditoria de animações

Dados primários em `qa/reference/animations.json`, coletados do navegador usando DevTools. Durações em milissegundos quando o efeito é temporal. `auto` nos efeitos ligados a timelines não é uma duração temporal fixa.

| Efeito | Trigger / estado inicial → final | Duração / delay / easing | Scroll, reverse e implementação |
| --- | --- | --- | --- |
| Linhas da hero | carregamento; translateY(105%) → 0, com máscara | 900; delays 0 e 90; cubic-bezier(.16,1,.3,1) | CSS local, mesma ordem e duração; sem replay até novo carregamento |
| Texto e notas da hero | carregamento; opacidade 0 → 1 | 800; delay 450; curva própria correspondente à entrada | CSS local; modo reduzido imediato |
| Título afundando | saída da hero; transform none → translateY(6vh) scale(.94), opacity 1 → .25 | timeline `auto`, linear | progresso de scroll local; reversível; compensação horizontal da fonte aberta |
| Figura da hero | saída da hero; subida e pequena escala | timeline `auto`, linear | aproximação via CSS e progresso de scroll |
| Brilho da hero | contínuo | 14000, alternado; ease-in-out no keyframe observado | iluminação própria via CSS e shader; fase e forma exatas não comprovadas |
| Véu / luz sobre busto | frame e ponteiro | sem duração única verificável para o original | shader WebGL próprio com ondas lentas, relevo por luminância e resposta ao ponteiro; máximo 30 fps, suspenso fora da viewport |
| Statement | aproximação da viewport; conteúdo mascarado → revelado | original usa `mask-rise` ligado a view timeline | local usa IntersectionObserver, clipping e curva de entrada; **não é equivalência exata do view timeline**; não reverte após revelar |
| Galeria | progresso da seção fixa | sequência de canvas/pinning; duração física não extraída | local: camadas, emendas, translação de textos, remoção do véu e tratamento cromático; reversível; extensão e física são aproximações |
| Argumento Philosophy | progresso da leitura; palavras atenuadas → completas | `scrub-fill`, auto, linear | cálculo local de posição por palavra, reversível; texto acessível único; sem duplicação para leitor de tela |
| Diagrama SPV | progresso da área fixa | original em canvas, timing completo não extraído | SVG próprio: véu, conexões e alvos; Source → Structure → Execute; mobile uma etapa por vez; reverse testado |
| Menu | clique; painel fora da tela → aberto | valores observados incluem 600 e 300; cubic-bezier(.16,1,.3,1) | painel 600 local; textos escalonados em 45 ms; aproximação do stagger; Escape e foco testados |
| Links / preview | ponteiro sobre linha | transições suaves; duração completa não comprovada | sublinhado, deslocamento do texto e cartão escuro junto ao ponteiro; 360 ms local; desabilitado em toque |
| Rodapé | aproximação da viewport | `card-detach`, `wordmark-rise`, `wordmark-settle`, auto | estrutura e wordmark implementados; **coreografia exata de detach/rise/settle não reproduzida** |
| Cursor | movimento / pulso observado de 900 ms | duração de pulso observada: 900 | halo local acompanha ponteiro; pulso exato não reproduzido; oculto em toque |

## Movimento reduzido e fallback

`prefers-reduced-motion` elimina entradas, rolagem suave e loops. Textos ficam completos; a galeria mostra um estado estático; todas as etapas SPV ficam disponíveis. O canvas renderiza um frame e não mantém loop. Sem WebGL ou após perda do contexto, a imagem permanece disponível. ResizeObserver, IntersectionObserver, MutationObserver, listeners, RAFs e recursos GL são liberados no unmount.

## Validação

`qa/scroll-phases.json` registra fases 0,1 → 0,5 → 0,9 → 0,1 e etapas 0 → 1 → 2 → 0. O canvas foi observado com `data-ready=true` e `gl.getError()=0`. Os testes interativos estão em `qa/interactions.json`.

Capturas estáticas não comprovam temporização. Não foi medida equivalência de shader, trajetória tridimensional, aceleração física, duração de inicialização ou todos os estados intermediários do original. Os contrastes atenuados durante a animação normal podem ser apontados por verificadores que avaliam conteúdo fora da viewport; a auditoria axe de estados estáveis usa movimento reduzido e não constitui declaração de conformidade integral WCAG.
