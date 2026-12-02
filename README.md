# Portfólio — Marcus Querol

Versão React do portfólio fornecido, com composição inspirada no hero 3D do MotionSites, retrato com boina bordô, avatar que reage ao cursor/toque, movimento dentro das letras e os componentes DecryptedText e Folder enviados nos anexos. Inclui oito projetos e a demonstração web do Subchefe.


## Página do AprovaAI

O AprovaAI tem uma página própria de estudo de caso em `projetos/aprovaai/` (entrada `src/pages/aprovaai-main.jsx`, componente `src/pages/AprovaCase.jsx`). O Vite gera as duas páginas (`build.rollupOptions.input` em `vite.config.js`). A página fica em `/projetos/` porque `/aprovaai/` no mesmo domínio já é o próprio app, publicado pelo repositório `rlampago22/aprovaai`. As telas em `public/assets/projects/aprovaai/` são capturas reais do app no ar (390 × 844, 2×). Os textos da página ficam no bloco `aprovaai` de cada arquivo em `src/i18n/`, e os links entre o portfólio e a página levam o idioma junto (`?lang=`). Um card com `page` em `src/data.js` abre essa página em vez da janela de detalhes.
## Abrir

- Abra `exports/portfolio-marcus.html` diretamente no navegador. Esse arquivo reúne aplicação, estilos, retrato e logos. As fontes do Google carregam pela internet, com fontes locais alternativas.
- Para desenvolver: `npm install` e `npm run dev`.
- Para gerar a versão de produção e o HTML único: `npm run export`.
- Para experimentar o Subchefe, abra o portfólio por HTTP (`npm run dev` ou hospedagem estática). O HTML aberto diretamente como arquivo mostra as demais animações e informa como acessar a demo. A pasta `exports/demos` acompanha o HTML exportado; o pacote completo para hospedagem contém o site e a demo.
- Publicação: o site fica em `https://rlampago22.github.io`. Para atualizar, rode `npm run deploy`: o script faz o build e envia a pasta `dist` para a branch `gh-pages`, que o GitHub Pages serve. Faça também o push da `main` para manter o código-fonte em dia. O repositório precisa se chamar `rlampago22.github.io`, porque a demo do Subchefe usa caminhos a partir da raiz do domínio.

## Conteúdo e edição

- Idiomas: `src/i18n/`. `pt.js` tem os textos da interface em português e `src/data.js` continua sendo a fonte do conteúdo longo; `en.js`, `es.js`, `fr.js` e `zh.js` trazem a interface traduzida e, em `content`, as traduções do conteúdo por id. O idioma vem de `?lang=xx` no link, depois da última escolha do visitante e por fim do idioma do navegador (inglês se nenhum bater). Ao trocar pelo botão, o link na barra de endereço passa a abrir naquele idioma. Ao editar um texto em `data.js`, atualize também as traduções. Para um idioma novo: copie `en.js`, traduza e registre em `LANGS` no `src/i18n/index.jsx`.
- `src/data.js`: oito projetos, na ordem em que aparecem (Subchefe, AprovaAI, Segurança com IA, LifeOS, RPC Peixes, este orientado pelo Prof. Marcus Vinicius Morini Querol, Sistema San Rafael, Handoff entre agentes e Usina Nuclear; Segurança com IA e Usina com o crédito das equipes), tecnologias, descrições, artigos, vídeos e contatos. O card "Handoff entre agentes" reúne o Antigravity Handoff e o Codex Handoff e mostra um botão para cada repositório (`repositories`); uma entrada com `icon: 'link'` vira um link comum, como o DOI do Zenodo no card "Segurança com IA". Em telas de duas colunas, o card da Usina se deita na linha inteira para a grade não deixar um card sozinho; a ordem dos cards também foi pensada para fechar as linhas (destaques e o card largo ocupam duas colunas), então confira a grade em 3 e 2 colunas ao reordenar. `highlights` vira uma fileira de selos no card (números e provas, como "11 → 28 de 28 critérios"); no card com `image` eles aparecem sob a imagem.
- `src/components/Reels.*`: seção "Ideias em vídeo" com cinco vídeos escolhidos por Marcus (quatro do @querol.ai, incluindo um recorte do primeiro ato de "A Mesa Vazia", e o reel do paraquedas da campanha do livro "A Vida Após a Morte") em celulares em leque. O vídeo da frente toca sem som quando a seção aparece e para com o botão de pausa do site; dá para trocar pelas setas, pelo teclado, arrastando ou clicando nos celulares laterais. Os MP4 (540p, até 1 Mbps, áudio AAC 64k) e as capas ficam em `public/assets/reels/`; textos em `reels` no `src/data.js` e nas traduções.
- `src/App.jsx`: hero, fluxo demonstrativo de IA, apresentação, trajetória, terminal e contato.
- `src/styles.css`: identidade visual e responsividade.
- `src/components/`: componentes React Bits adaptados dos prompts fornecidos, com teclado e pausa controlada pelo site.
- `public/assets/`: retrato otimizado em WebP, ícones SVG e as imagens que aparecem quando um link é compartilhado: `og.jpg` (portfólio) e `og-aprovaai.jpg` (estudo de caso). Elas saem de `scripts/og-card.html` e `scripts/og-aprovaai.html` com `node scripts/build-og-image.mjs` (Playwright; ver o comentário no script). As tags Open Graph e Twitter ficam no `index.html` e no `projetos/aprovaai/index.html` e são estáticas, em português, porque os robôs de pré-visualização não rodam JavaScript.
- `source-assets/marcus-3d.png`: retrato original em PNG (1,7 MB), fora de `public/` para não ir ao site; o site usa o WebP.
- `src/components/InteractiveAvatar.*`: inclinação com suavização, reação ao clique/toque e pausa. Os olhos seguem o cursor: as íris são camadas separadas (`public/assets/eyes/`), recortadas no formato de cada olho e posicionadas sobre o retrato de 1254 px; o branco por baixo foi preenchido a partir da própria imagem. Se o retrato mudar, as camadas e as medidas em `EYES` precisam ser refeitas.
- Logos de ChatGPT, Claude e Gemini no hero se afastam e crescem um pouco quando o cursor se aproxima (efeito em `src/App.jsx`).
- `src/components/KineticTitle.*`: brilho e textura de código recortados dentro das letras.
- `src/components/Intro.*` e `src/components/PromptBar.*`: abertura com a PromptBar do React Bits, que digita “ir para o portfólio do Marcus”, envia e abre o site. Aparece uma vez por visita (sessionStorage) e pode ser pulada pelo botão, por Esc ou por um toque. A PromptBar ganhou só a opção `autoType` para a digitação automática.
- `src/components/AboutIntro.*`: “Sobre mim” logo após o hero: título com o WarpText (efeito de vidro em WebGL), parágrafo que sobe palavra por palavra com o SplitText (GSAP) na primeira vez que aparece, e a ficha `sobre-mim.md` com a foto `public/assets/marcus-foto.jpg`. Texto e ficha ficam em `src/data.js` (`aboutText`, `aboutFacts`, `graduationProgress`).
- `src/components/Journey.*`: trajetória com contexto e atuação no PET-Saúde e-Cidadania, no Apoio à Gestão Acadêmica e na graduação (`journey` em `src/data.js`).
- Menu: Laboratório e Vídeos são links `nav-extra`, que aparecem na barra só acima de 1180 px (entre 601 e 1180 px não cabem) e sempre no menu do celular.
- Atalhos para GitHub, Instagram, Lattes, ORCID, e-mail e WhatsApp ficam na base do hero (`socials` em `src/App.jsx`), além do contato no fim da página.
- `src/components/Landings.*`: galeria com prints de duas demonstrações de landing pages feitas com IA: JAZEAN e Instituto Alegrete (`landings` em `src/data.js`, imagens em `public/assets/landings/`). Os sites originais ficam nas pastas de Marcus e não são publicados.
- `src/components/Toolbox.*`: ferramentas por categoria e idiomas (`toolGroups` e `languages` em `src/data.js`).
- Na Pesquisa, as publicações com `featured: true` em `papers` (SBSC, ERBD e Springer) ficam sempre visíveis; o botão “Ver todas” abre as demais.
- `src/components/Interests.*`: seção “Fora do código” (psicologia, pesca, esportes e música), cada uma com um vídeo do avatar em `public/assets/hobbies/` (MP4 720p sem áudio + JPG do primeiro quadro). A música também mostra o player compacto do Spotify com a playlist Vibez diferente.
- `src/components/SubchefeDemo.*`: apresentação do aplicativo e demonstração em um iframe em formato de celular, com um link para abrir a demo sozinha numa aba (tela cheia no celular).
- `public/demos/subchefe/`: interface web real do app, preparada a partir de uma cópia isolada, com registros fictícios em memória.
- `scripts/build-subchefe-demo.mjs`: reconstrói a demo a partir de `C:/Users/Querol/Documents/App_regulação`. Execute `npm run demo:build` antes de `npm run export` quando o app original mudar.

Dentro do portfólio, a demo do Subchefe é desenhada com 390 px de largura (tamanho de celular) e reduzida para caber na moldura; `scripts/subchefe-bridge.js` esconde as barras de rolagem, cria o espaço inferior de celular e dá altura suficiente aos rótulos das abas. `npm run demo:build` já injeta esse script.

O painel de IA e o terminal são demonstrações locais. O formulário prepara uma mensagem no WhatsApp; o visitante revisa e envia no próprio aplicativo. A cópia de e-mail só confirma sucesso após a Clipboard API responder.

O Subchefe usa a própria interface e as regras do aplicativo: check-in, pontuação, média móvel, diário, gráficos, comparativos, níveis e paletas. A demo começa com 21 dias fictícios e guarda alterações somente em memória; reiniciar restaura o exemplo. API keys e chamadas externas de IA ficam desativadas e a análise exibida é um exemplo fixo claramente identificado. Notificações, voz e tempo de tela automático dependem do aplicativo Android e não fazem parte da demonstração. O app original e seus dados não são modificados. O desenvolvimento assistido por Claude Code é declarado na apresentação do projeto.

O avatar atual é o retrato transparente transformado em camadas com perspectiva. Para expressões faciais naturais, piscar, falar ou mostrar outros ângulos, será necessário um modelo GLB/GLTF com rig e animações; isso pode substituir a imagem no mesmo espaço do hero.

As animações iniciam automaticamente em cada visita, conforme solicitado. O avatar faz uma saudação após o retrato carregar e mantém a flutuação; o nome tem animação contínua dentro das letras. O botão do topo pausa e retoma tudo durante a visita. A pausa antiga salva no navegador é descartada, e o botão do avatar também permite retomar. A preferência explícita de autoplay do site prevalece sobre a configuração de reduzir movimento do sistema.

Foram mantidos os contatos, repositórios, formação, vínculos e publicações do HTML fornecido. Não foram acrescentados links fictícios de redes sociais; as playlists vêm do perfil público de Marcus no Spotify. As métricas de economia de tokens sem metodologia no documento original não foram repetidas. O site está em cinco idiomas (português, inglês, espanhol, francês e chinês simplificado), com o seletor de idioma no topo. O retrato é uma imagem com movimento e perspectiva, não um modelo 3D volumétrico.

## Próximos ajustes sugeridos

1. Adicionar o link real do LinkedIn e um CV em PDF (botão no hero).
2. Confirmar a coautoria no resumo sobre testagem rápida de ISTs da II Mostra PET-Saúde Digital antes de incluí-lo na Pesquisa.
3. Adicionar capturas reais do LifeOS e da Usina Nuclear (os cards ainda mostram só a pasta); completar o DOI/link do capítulo Springer.
4. Atualizar `qa/check.cjs`, que ainda espera sete projetos e nomes antigos.

## Referências e créditos

- Referência de composição: [MotionSites — 3D Portfolio](https://motionsites.ai/?prompt=3d-jack-portfolio-hero). Composição própria; nenhum código premium foi copiado.
- Animações: [React Bits](https://reactbits.dev/) — código dos anexos fornecidos; licença preservada em `licenses/React-Bits.txt` (MIT + Commons Clause).
- Logos: [Lobe Icons](https://github.com/lobehub/lobe-icons) — licença preservada em `licenses/Lobe-Icons.txt` (MIT).
- Ícones de interface: Lucide; Hugeicons (pacote gratuito) na PromptBar. Fontes: Space Grotesk, Manrope e IBM Plex Mono, via Google Fonts.
- Retrato e conteúdo inicial: arquivos fornecidos pelo usuário. Os arquivos originais em Downloads permanecem intactos.

## Verificação

`qa/check.cjs` reúne verificações de comportamento com Playwright CLI: filtros, teclado, pastas, diálogo, menu móvel, terminal, mensagem de contato, pausa/autoplay e larguras de 320 a 1440 px. Execute com o servidor local ativo usando `playwright-cli -s=qa run-code --filename=qa/check.cjs`.

`qa/subchefe-check.cjs` verifica carregamento por solicitação, fontes, check-in, atualização dos gráficos, análise ilustrativa, ausência de chamadas aos provedores de IA, registros em memória e reinício. Avatar e letras também foram conferidos por cursor, clique, teclado e movimento reduzido em desktop e celular.

`qa/autoplay-check.cjs` cobre a regressão do botão desabilitado: visita com uma pausa antiga salva e sistema em reduzir movimento, início automático, saudação, flutuação, letras, pausa manual, retomada pelo avatar e nova visita animada.
