# Correções após a comparação das oito imagens

Revisão local em 10/11/2026. Este documento substitui as descrições de mídia e cenas 3D nos relatórios anteriores.

## Correções

- O DevTools do Chrome foi usado para medir CSS, viewport, fontes, cores e grade. O console do worker confirmou que a referência carrega sequências de malhas de tecido. Nenhuma dessas sequências foi incorporada.
- Escala em telas largas: `max(16px, 1.7777778svh)` na raiz, em vez de 120% fixos. Em 1920 × 945, o resultado é 16,8 px; o texto de corpo fica em 19,95 px.
- Container de 87,5 rem com padding de 6 rem: conteúdo de 1268,4 px, alinhado em x = 318,3 px quando a área útil mede 1905 px.
- Parágrafo de “What we do” em 621,6 px; títulos dos cartões em 63 px. “Seed to / Series A”, “Finance and / technology” e “Europe / as a base” quebram como na referência.
- Fundo escuro preto, título com gradiente pêssego e Arial do sistema como alternativa com pontos quadrados.
- Busto gerado e fotografia da galeria removidos da interface. Os arquivos anteriores foram preservados em `qa/previous-media/`.
- Malha real do David obtida do acervo Scan the World/SMK no Google Arts & Culture. O museu disponibiliza seus escaneamentos de esculturas em domínio público. Fonte e créditos estão em `public/models/CREDITS.txt` e na página legal.
- Tecido próprio gerado sobre a geometria com raycasting, restrições de contato e relaxamento da superfície. Iluminação e movimento usam shaders próprios. Não se trata de uma reprodução do solver da referência.
- Galeria com escultura 3D e revelação reversível pelo scroll; frase inicial em uma linha no desktop. Costuras reposicionadas.
- Os cubos SVG foram substituídos por três bustos cobertos por tecido, com poses diferentes. Rótulos centralizados e etapas com destaque por progresso.
- Cursor circular fino no lugar do ponto azul. Marca redesenhada com curvas próprias. Navegação indica a seção atual.
- Conteúdo já ultrapassado pelo scroll recebe o reveal, evitando títulos invisíveis ao entrar por âncoras ou saltos de rolagem.
- A renderização fica limitada a 30 fps durante movimento e suspende fora da tela. Movimento reduzido renderiza por evento, sem loop contínuo.

## Limites

O desenho das fontes, a marca, a forma do busto e o comportamento do tecido ainda diferem. A malha da cabeça deriva do escaneamento completo do David, enquanto a referência atribui seu busto a 1d_inc. A extensão da galeria e a coreografia do tecido não foram comprovadas como equivalentes em todos os estados. Os relatórios anteriores de acessibilidade e matriz de rotas não devem ser interpretados como uma nova auditoria completa desta revisão.

As capturas desta revisão ficam em `qa/corrections/`. Não houve commit, push ou publicação.

## Verificação desta revisão

- `npm run build`: aprovado; 32 páginas geradas pelo build.
- `npm run typecheck` e `npm run lint`: aprovados.
- `npm test`: 6/6 testes aprovados, cobrindo rotas, links, âncoras, mídia local e limites da demonstração do portal.
- Prettier: arquivos alterados de interface aprovados.
- `npm audit --omit=dev`: zero vulnerabilidades de produção. O audit completo ainda reporta oito avisos moderados nas dependências de desenvolvimento.
- Chrome com DevTools: capturas em 1920 × 945 e 390 × 844; canvases prontos; nenhum novo erro no console durante a validação final.
- Mobile: sem overflow horizontal, menu abre/fecha, tema claro renderiza e preferência de movimento reduzido é reconhecida.
- SPV mobile: avanço para etapa 2 mostra somente “SPV C”; retorno do scroll volta à etapa 0. A seleção visual acompanha a etapa.
- A malha completa da galeria tem carregamento adiado até a aproximação dessa seção. A fonte de 70 MB fica fora de `public/`; as superfícies do tecido têm aproximadamente 1,16 MB cada.

A validação de navegador desta revisão foi feita no servidor local de desenvolvimento já aberto. O build de produção passou separadamente. As auditorias antigas de acessibilidade não foram repetidas integralmente.

## Iluminação e definição do busto

Os três vídeos guiaram a resposta ao ponteiro na abertura, na galeria e na sequência SPV. A posição da luz é projetada sobre a cena 3D e acompanha o mouse com amortecimento. A luz de repouso tem uma oscilação leve. Com movimento reduzido, a iluminação responde por evento e a cena fica estática quando o mouse para.

O recorte final enviado pelo usuário orientou a pose em três quartos e a largura dos reflexos. Cada superfície do véu tem 65.535 vértices e 130.048 triângulos, com amostras concentradas no rosto e índices de 16 bits. As normais interpoladas do escaneamento preservam o relevo. O alisamento varia entre rosto, cabelo e tecido solto. A malha e o contorno dos ombros ainda diferem da referência.

O Chrome DevTools Protocol moveu o ponteiro para lados opostos em 1920 × 945. A luminância mudou nas quatro cenas verificadas, incluindo a escultura após a revelação na galeria. Na abertura com movimento reduzido, dois frames com o ponteiro parado foram idênticos na região do busto. O teste móvel em 390 × 844 confirmou a renderização com entrada por toque e sem overflow horizontal.

O recorte, o vídeo da resposta ao mouse e as medições ficam em `qa/lighting/`. A revisão foi validada na porta 3001, já que a porta 3000 servia outro projeto.

## Busto em imagem e luz do hero — 11/11/2026

Esta revisão substitui o busto 3D do hero e os bustos 3D da sequência SPV por um PNG transparente em alta definição. A imagem segue o busto de Aristóteles enviado pelo usuário; o recorte removeu biblioteca, mesa e marcas sobrepostas. O tecido visto na escultura é parte do traje talhado em mármore. Não há véu translúcido separado. O asset tem 1199 × 1312 px e canal alpha em `public/images/hero-bust-aristotle-profile.png`.

O hero inclina a imagem alguns graus conforme a rolagem. O cursor e o reflexo laranja só aparecem sobre a área do busto, com um arco que acompanha a direção do movimento. O fundo de luz cinza fica em uma camada fixa compartilhada entre seções e passa visualmente por trás da navbar. A navbar não aplica um filtro próprio. Os cartões de “Stages” e “Founders” destacam sua linha superior, rótulo e título no hover.

A imagem foi produzida pela ferramenta nativa `image_gen`, usando o busto de Aristóteles enviado como identidade e a captura original Paligan como referência de luz. Prompt: gerar um busto de mármore do Aristóteles, reconhecível, em perfil de três quartos voltado para a direita; preservar barba e cabelo esculpidos; remover ambiente, letras, marcas e véu; usar chiaroscuro em tons cinza e canal alpha transparente.

DevTools Protocol em Chrome verificou 1920 × 945 e 390 × 844. O cursor fica ativo sobre o busto e oculto fora dele; o hover das duas famílias de cartões ativa a linha laranja; a imagem recebe inclinação com o scroll; a viewport móvel não tem overflow horizontal; o console não registrou erros. Capturas ficam em `qa/interaction-review/`.

O hero e o diagrama SPV usam uma imagem fixa, sem iluminação física renderizada em tempo real sobre o mármore. A luz do mouse é um reflexo laranja em camada sobre a imagem. O asset segue a referência enviada, mas não é um scan fotogramétrico do mesmo objeto do original Paligan.

## Campo de fundo sem personagens — 11/11/2026

Correção posterior: todas as figuras e bustos foram retirados das seções visíveis. O fundo preto recebe névoa cinza lenta presa aos limites do Hero e de “How We Invest”. A galeria “We Work Behind The Scenes”, Filosofia, What We Do, Insights, Work With Us e o rodapé ficam sem esse campo. Camadas com distorção por ruído fractal animado criam contornos de fumaça que também se deslocam suavemente com o mouse, sem cursor customizado ou halo seguindo o ponteiro. As linhas superiores de How We Invest, Insights, Work With Us e do rodapé atravessam a largura visível; a borda inferior dos cartões de What We Do foi removida para suavizar a passagem à galeria.
