// The personal address is the main one (it outlives the degree); the university one stays as a second option.
export const email = 'marcusjr2204@gmail.com';
export const academicEmail = 'marcusquerol.aluno@unipampa.edu.br';
export const github = 'https://github.com/rlampago22';
export const projects = [
  {
    id: 'subchefe', title: 'Subchefe', short: 'Um pequeno passo, todos os dias.',
    category: 'Aplicações', color: '#75917c', label: 'ROTINA & HÁBITOS',
    description: 'Um check-in diário vira pontuação, progresso e comparativos de rotina.',
    detail: 'Aplicativo Android pessoal de acompanhamento de rotina e hábitos. Combina check-in diário, média móvel de sete dias, progressão por níveis, comparativos e análise opcional com Claude ou Groq. Os registros ficam no aparelho, a lógica fica em funções puras cobertas por mais de 260 testes automatizados (node:test) e a entrega é feita por EAS Build (APK) e EAS Update (OTA). Desenvolvido com apoio do Claude Code, sob minha direção de produto e com uso e testes reais. A demonstração web usa apenas registros fictícios e análise ilustrativa.',
    stack: ['React Native', 'TypeScript', 'Expo', 'Kotlin'], flow: ['Check-in', 'Progresso', 'Comparativos'],
    repository: null, demo: '#subchefe', featured: true,
  },
  {
    id: 'aprovaai', title: 'AprovaAI', short: 'Estudo para concurso, no ritmo de cada um.',
    category: 'Aplicações', color: '#2f9e8c', label: 'PRODUTO · NO AR',
    description: 'App de estudos para concurso público: 1.337 questões, um roteiro novo a cada dia e a explicação de cada alternativa.',
    detail: 'App de estudos para o concurso de Assistente em Administração do IFFar (Edital 406/2026, banca Fundatec), desenvolvido com programação assistida por IA. Organiza os 55 tópicos do edital, monta o roteiro de cada dia a partir da energia e do tempo disponível e explica cada alternativa das 1.337 questões, 633 delas de provas oficiais. Roda inteiro no navegador, sem cadastro. Uma versão com contas e vários editais está em desenvolvimento.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vitest'], flow: ['Edital', 'Roteiro do dia', 'Questões explicadas'],
    highlights: ['No ar', '1.337 questões', '633 de provas oficiais'],
    page: 'projetos/aprovaai/', live: 'https://rlampago22.github.io/aprovaai/',
    repositories: [{ name: 'aprovaai', url: 'https://github.com/rlampago22/aprovaai' }],
  },
  {
    id: 'seguranca-ia', title: 'Segurança com IA', short: 'Código gerado por IA, protegido na medida do risco.',
    category: 'Agentes de IA', color: '#b07285', label: 'PESQUISA · SEGURANÇA',
    description: 'Uma skill que leva agentes de código a proteger o app na medida do risco e um experimento sobre como o prompt muda a detecção de vulnerabilidades por um LLM.',
    detail: 'Duas frentes para a mesma pergunta: dá para confiar na IA quando o assunto é a segurança do código? A primeira é a contextual-security, uma skill para agentes de código baseada no OWASP ASVS 5.0. Ela identifica o tipo de app, escolhe o nível de proteção (N1 a N3), aplica só as regras que valem para ele e confere o resultado com um script antes de o agente dizer que terminou. Nos testes com o Antigravity, os apps gerados passaram de 11 para 28 dos 28 critérios de segurança avaliados. A segunda é um experimento controlado da disciplina de Verificação e Validação, feito com Gabriel Martinez, Kaique Schio, Luan Martins, Pedro Ayres e Vinicius Gonçalves: o GPT-4.1-mini analisou 120 casos em Java do OWASP Benchmark, cinco vezes cada, com quatro estratégias de prompt. O modelo encontrou quase todas as falhas, mas gerou muitos alarmes falsos. O Chain-of-Thought teve o melhor F1 (0,848) e também foi o menos estável entre as repetições. Código, prompts e respostas estão no pacote de replicação arquivado no Zenodo.',
    stack: ['OWASP ASVS', 'Python', 'Agent Skills', 'Azure OpenAI'], flow: ['Perfil do app', 'Regras do ASVS', 'Checagem final'],
    highlights: ['11 → 28 de 28 critérios', 'F1 0,848 com CoT', 'Replicável · Zenodo'],
    repositories: [{ name: 'vv-llm-vulnerabilidades', url: 'https://github.com/rlampago22/vv-llm-vulnerabilidades' }, { name: 'Zenodo · DOI', url: 'https://doi.org/10.5281/zenodo.24454531', icon: 'link' }],
  },
  {
    id: 'life-os', title: 'LifeOS', short: 'Meu dia em um só painel.',
    category: 'Agentes de IA', color: '#c49a5a', label: 'PAINEL PESSOAL',
    description: 'E-mails, agenda, tarefas e prazos do Moodle em uma tela, com agentes de IA que mandam o briefing do dia e me chamam para revisar a noite. A segunda versão roda 24 horas na nuvem.',
    detail: 'Painel pessoal que reúne em uma tela e-mails prioritários, agenda com links de reunião, tarefas por prioridade e os prazos do Moodle da UNIPAMPA. Agentes com Gemini mandam um briefing de manhã, conduzem uma revisão à noite que vira diário e fazem uma retrospectiva no domingo, pelo Telegram ou pelo WhatsApp. A primeira versão rodava só no meu computador. Na segunda, o painel foi para a nuvem: Next.js na Vercel, dados no Supabase, rotinas agendadas, notificações pelo ntfy e login pessoal, funcionando 24 horas sem depender do PC ligado.',
    stack: ['Next.js', 'TypeScript', 'Gemini', 'Supabase', 'Vercel'], flow: ['E-mails & agenda', 'Agentes de IA', 'Briefing no celular'],
    highlights: ['24 h na nuvem', 'Briefing de manhã, revisão à noite'],
    shots: ['projects/life-os/painel.webp', 'projects/life-os/prazos.webp', 'projects/life-os/revisao.webp'],
    shotCaptions: ['Tela Hoje: prazos atrasados, semana do semestre e agenda do dia', 'Prazos do Moodle quebrados em passos, plano de estudo e e-mails resumidos', 'Retrospectiva semanal escrita pelo agente: o que deu certo, gargalos e foco da próxima semana'],
    repository: null, featured: true,
  },
  {
    id: 'rpc-peixes', title: 'RPC Peixes', short: 'Do dado à curva.',
    category: 'Aplicações', color: '#5f8aa3', label: 'SOFTWARE CIENTÍFICO',
    description: 'Análise da relação peso–comprimento de peixes, das medidas de campo à curva ajustada, em um único fluxo que roda no computador do pesquisador. O gráfico ao lado é a análise real do grumatã da Barragem Sanchurí, publicada nos anais do 18º SIEPE.',
    detail: 'Aplicação local para a biologia pesqueira organizar, validar e analisar dados biométricos. Recebe comprimento total e padrão, sexo e peso por digitação, colagem ou planilhas (XLSX, XLS e CSV), aponta registros inconsistentes e compara os modelos linear, potencial (W = a·L^b) e exponencial com R, R² e intervalos de confiança. Um clique no ponto do gráfico localiza o exemplar para corrigir ou excluir. Os projetos ficam em SQLite no próprio computador e os resultados saem em Excel, CSV, PNG, SVG ou PDF. Desenvolvido com programação assistida por IA (Codex), com requisitos, método e interpretação sob decisão humana, e orientação do Prof. Marcus Vinicius Morini Querol (NUPILABRU/UNIPAMPA). O RPC Peixes já analisou os dados do grumatã (Prochilodus lineatus) da Barragem Sanchurí, trabalho publicado nos anais do 18º SIEPE.',
    stack: ['Python', 'Streamlit', 'SQLite', 'SciPy'], flow: ['Biometria', 'Validação', 'Curva ajustada'],
    highlights: ['3 modelos de regressão', '25 testes automatizados', 'Local e offline'],
    image: 'projects/rpc-peixes-grafico.webp', imageAlt: 'Gráfico do RPC Peixes: relação peso–comprimento de 10 grumatãs da Barragem Sanchurí, com curva potencial ajustada e intervalo de confiança de 95%',
    repository: null, wide: true,
  },
  {
    id: 'SISTEMA-SAN-RAFAEL', title: 'Sistema San Rafael', short: 'Gestão que simplifica a rotina.',
    category: 'Aplicações', color: '#819ab7', label: 'SOFTWARE APLICADO',
    description: 'Finanças condominiais organizadas em uma aplicação simples.',
    detail: 'Sistema para a rotina financeira de um condomínio, entregue para um cliente real (Edifício San Rafael, nov.–dez. 2025): rateio, pagamentos, acompanhamento de inadimplência, fluxo de caixa, dashboard com filtros e exportação de relatórios em PDF e CSV. Os requisitos foram levantados junto ao cliente.',
    stack: ['Python', 'Streamlit'], flow: ['Lançamentos', 'Fluxo de caixa', 'Relatórios'],
    highlights: ['Cliente real', 'Relatórios em PDF e CSV'],
  },
  {
    id: 'agent-handoff', title: 'Handoff entre agentes', short: 'Troca a ferramenta, fica o contexto.',
    category: 'Agentes de IA', color: '#a49acb', label: 'CONTINUIDADE ENTRE IAS',
    description: 'Duas pontes que levam o contexto de uma sessão de IA para outra: do Antigravity para o Codex e do Codex para Claude ou Gemini.',
    detail: 'Quando um agente para no meio do trabalho, recomeçar em outro costuma significar explicar tudo de novo. Criei duas pontes para isso. O Antigravity Handoff reúne objetivos, conversas recentes, estado do Git e artefatos em um documento Markdown pronto para o Codex. O Codex Handoff lê as sessões do Codex com Python e SQLite e organiza a passagem de trabalho para Claude, Gemini ou Cursor. Nos dois casos, a próxima ferramenta começa de onde a anterior parou.',
    stack: ['Python', 'SQLite', 'PowerShell'], flow: ['Antigravity / Codex', 'handoff.md', 'Claude / Gemini'],
    repositories: [{ name: 'antigravity-handoff', url: 'https://github.com/rlampago22/antigravity-handoff' }, { name: 'codex-handoff', url: 'https://github.com/rlampago22/codex-handoff' }],
  },
  {
    id: 'usina-nuclear', title: 'Usina Nuclear', short: 'Supervisão em tempo real, com trilha de auditoria.',
    category: 'Aplicações', color: '#6c8f8b', label: 'PROJETO EM EQUIPE',
    description: 'Central de supervisão de cinco reatores no estilo SCADA, com telemetria, alarmes e auditoria. Feita em equipe na disciplina Resolução de Problemas IV.',
    detail: 'Sistema acadêmico de supervisão de uma usina nuclear, desenvolvido na disciplina Resolução de Problemas IV da UNIPAMPA com Álvaro Domingues, Bruno Rocha, Bernardo Dorneles e José Guilherme Monteiro, com orientação dos professores Fabio Paulo Basso e Gilleanes Guedes. O núcleo é orientado a eventos (EventBus em Java): acompanha temperatura, pressão, radiação e fluxo, dispara alarmes por limiar e alimenta uma interface web escura no estilo SCADA, que partiu do meu protótipo em Swing. Minha trilha foi auditoria e casos de uso: a trilha de auditoria append-only com cadeia SHA-256 no PostgreSQL, a biometria e o segundo fator no login e o protocolo de contingência, que trava o núcleo e avisa com sirene e voz. O repositório do time passa de 100 pull requests.',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'React', 'Docker'], flow: ['Telemetria', 'Alarmes', 'Auditoria'],
    highlights: ['5 reatores simulados', 'Auditoria com cadeia SHA-256', '+100 pull requests'],
    shots: ['projects/usina-nuclear/alarme.webp', 'projects/usina-nuclear/alarme-grafico.webp', 'projects/usina-nuclear/central.webp', 'projects/usina-nuclear/auditoria.webp'],
    shotCaptions: ['Visão geral com alarme crítico ativo no Reator-03', 'Temperatura do núcleo do Reator-03 passando do limite seguro', 'Os cinco reatores estáveis, com radiação e temperatura em tempo real', 'Trilha de auditoria com cadeia de hash SHA-256 íntegra'],
    repository: 'https://github.com/rlampago22/RP-IV',
  },
];

export const papers = [
  { label: 'SBSC · 2026', role: 'Primeiro autor', title: 'App SAE: Uma Tecnologia Social Voltada à Adesão Medicamentosa no Serviço de Atenção Especializada', url: 'https://sol.sbc.org.br/index.php/sbsc/article/view/42950', topic: 'Saúde Digital · artigo completo', featured: true },
  { label: 'ERBD · 2026', role: 'Coautor', title: 'Sistema de Recomendação em Tempo Real via Processamento de Fluxo sobre Bancos de Dados Distribuídos', url: 'https://sol.sbc.org.br/index.php/erbd/article/view/43874', topic: 'Dados & sistemas · artigo completo', featured: true },
  { label: 'SPRINGER · 2026', role: 'Coautor', title: 'Contributions of Software Engineering to Digital Health in Brazil for Older Adults', url: 'https://doi.org/10.1007/978-3-032-23747-7', topic: 'Saúde Digital · capítulo em Gerontechnology VII (IWoG 2025, Évora)', featured: true },
  { label: 'SIEPE · 2026', role: 'Primeiro autor', title: 'Desenvolvimento de Software para Análise da Relação Peso-Comprimento em Peixes', topic: 'Software científico · resumo (RPC Peixes)' },
  { label: 'SIEPE · 2026', role: 'Coautor', title: 'Relação Peso-Comprimento de Prochilodus lineatus na Barragem Sanchurí, Bioma Pampa', url: 'https://periodicos.unipampa.edu.br/index.php/SIEPE/article/view/123331', topic: 'Ictiologia · Anais do 18º SIEPE (Pesquisa), com análise no RPC Peixes' },
  { label: 'SIEPE · 2026', role: 'Primeiro autor', title: 'Dimensão Cultural no Cuidado em Saúde: Relato de Experiência no VER-SUS', url: 'https://periodicos.unipampa.edu.br/index.php/SIEPE/article/view/123838', topic: 'Saúde coletiva · Anais do 18º SIEPE (Cultura)' },
  { label: 'PET-SAÚDE DIGITAL · 2026', role: 'Primeiro autor', title: 'Território, Cuidado e Tecnologia: Relato de Experiência no VER-SUS', url: 'https://repositorio.unipampa.edu.br/server/api/core/bitstreams/f0478db0-bb3d-4a5a-97a0-6845b65188e6/content', topic: 'II Mostra PET-Saúde Digital Pampa Conectado' },
  { label: 'PET-SAÚDE DIGITAL · 2026', role: 'Coautor', title: 'Engenharia de Software Integrada à Saúde Digital no SUS: Relato de Experiência no PET-Saúde e-Cidadania', url: 'https://repositorio.unipampa.edu.br/server/api/core/bitstreams/f0478db0-bb3d-4a5a-97a0-6845b65188e6/content', topic: 'II Mostra PET-Saúde Digital Pampa Conectado' },
];

export const spotifyProfile = 'https://open.spotify.com/user/31nehsiaqpbxu5wkyedxfudnewum';
export const instagram = 'https://www.instagram.com/marcusqueroll/';

// Cada interesse tem um vídeo do avatar em public/assets/hobbies/.
// Para trocar, substitua o MP4 (720p, curto, sem áudio) e o JPG do primeiro quadro.
export const interests = [
  {
    id: 'psicologia', label: 'Psicologia', kicker: 'PAIXÃO',
    title: 'Entender as pessoas.',
    text: 'Sou apaixonado por psicologia: como pensamos, decidimos e criamos hábitos. Essa curiosidade aparece no que construo, do Subchefe à pesquisa em saúde.',
    video: 'hobbies/psicologia.mp4', poster: 'hobbies/psicologia-poster.jpg',
  },
  {
    id: 'pesca', label: 'Pesca', kicker: 'HOBBY',
    title: 'Linha na água, cabeça no lugar.',
    text: 'Pescar é o meu jeito de desacelerar. Paciência, silêncio e tempo para pensar.',
    video: 'hobbies/pesca.mp4', poster: 'hobbies/pesca-poster.jpg', focus: '35% center',
  },
  {
    id: 'esportes', label: 'Esportes', kicker: 'HOBBY',
    title: 'Bola no pé e time em campo.',
    text: 'Futebol e esporte fazem parte da rotina: disciplina, trabalho em equipe e um pouco de competição.',
    video: 'hobbies/esportes.mp4', poster: 'hobbies/esportes-poster.jpg',
  },
  {
    id: 'musica', label: 'Música', kicker: 'TRILHA SONORA',
    title: 'O que toca enquanto eu programo.',
    text: 'Programando, estudando ou treinando, sempre tem uma playlist rolando. Esta é uma das minhas.',
    video: 'hobbies/musica.mp4', poster: 'hobbies/musica-poster.jpg',
    playlist: { id: '4JabFhTYjkve0tGDhpEuiJ', name: 'Vibez diferente' },
  },
];

export const orcid = 'https://orcid.org/0009-0005-9192-0121';
export const lattes = 'https://lattes.cnpq.br/5322341445729243';
export const graduationProgress = 50;

export const aboutText = 'Sou o Marcus Querol, natural de Uruguaiana, e estou na metade da graduação em Engenharia de Software na UNIPAMPA, Campus Alegrete. Já tenho experiência com desenvolvimento de sistemas, automação de processos e engenharia de requisitos, em projetos acadêmicos, de extensão e com cliente real. Me interesso por inteligência artificial e por psicologia e quero unir as duas em tecnologia que ajude a criar hábitos melhores e a usar a própria tecnologia com mais consciência. É nessas áreas que busco minha próxima oportunidade.';

export const aboutFacts = [
  { id: 'origem', label: 'Origem', value: 'Uruguaiana, RS · hoje em Alegrete' },
  { id: 'curso', label: 'Curso', value: 'Engenharia de Software · UNIPAMPA, Campus Alegrete (noturno)' },
  { id: 'interesses', label: 'Interesses', value: 'Inteligência artificial × psicologia: hábitos e uso consciente da tecnologia' },
  { id: 'bolsas', label: 'Bolsista', value: 'PET-Saúde e-Cidadania · Apoio à Gestão Acadêmica' },
];

export const journey = [
  {
    id: 'pet-saude', date: 'AGO 2025 — ATUAL', role: 'Monitor bolsista',
    title: 'PET-Saúde e-Cidadania', org: 'PET-Saúde: Informação e Saúde Digital · Pampa Conectado',
    context: 'O PET-Saúde (Programa de Educação pelo Trabalho para a Saúde), do Ministério da Saúde com o MEC, aproxima universidade, serviços do SUS e comunidade. Na edição Informação e Saúde Digital, a UNIPAMPA coordena o projeto Pampa Conectado, com as secretarias de saúde de Alegrete, Bagé, Itaqui, Jaguari e Uruguaiana.',
    group: 'O e-Cidadania trabalha entre tecnologia e serviços de saúde: letramento digital em saúde, saúde da pessoa idosa, visitas técnicas a unidades de Alegrete e Uruguaiana, cursos para cuidadores e profissionais do SUS e recursos educacionais abertos.',
    work: 'Levo a engenharia de software para o grupo: visitas de campo, levantamento de necessidades, Documento de Requisitos de Software (SRS) e prototipação mobile com IA generativa do App SAE, que virou artigo no SBSC 2026. Também participei do VER-SUS em Uruguaiana.',
    tags: ['Saúde digital', 'Requisitos', 'App SAE', 'VER-SUS'],
  },
  {
    id: 'gestao', date: 'ABR 2026 — ATUAL', role: 'Bolsista',
    title: 'Apoio à Gestão Acadêmica', org: 'Coordenação de Engenharia de Software · UNIPAMPA/PROGRAD',
    context: 'Bolsa da PROGRAD que apoia coordenações acadêmicas e de curso para aprimorar processos, qualificar o ingresso de novos alunos e combater a evasão e a retenção.',
    work: 'Na coordenação de Engenharia de Software, criei uma automação em Python e Playwright que acessa o sistema GURI, baixa os planos de ensino e os organiza no Google Drive. Também pratico Git, testes, requisitos e agentes autônomos com Agno.',
    tags: ['Python', 'Playwright', 'Google Drive API', 'Agno'],
  },
  {
    id: 'graduacao', date: '2025 — 2028 · PREVISÃO', role: 'Graduação',
    title: 'Engenharia de Software', org: 'Universidade Federal do Pampa · Campus Alegrete',
    course: 'Bacharelado que forma para todo o ciclo de vida do software: requisitos, arquitetura, construção, testes, qualidade e gestão de projetos. Estou na metade do curso e levo para a sala o que aprendo na pesquisa e nas bolsas, e vice-versa.',
    progress: graduationProgress,
    extra: 'Residência em TIC 16 (BRISA, SOFTEX, MCTI e UNIPAMPA, 180 h, 2025), VER-SUS (84 h, 2026), IA e Ferramentas e Git no VS Code (UNIPAMPA, 2026) e Python 3 (Curso em Vídeo).',
    tags: ['Requisitos', 'Arquitetura', 'Testes', 'Gestão de projetos'],
  },
];

export const toolGroups = [
  { id: 'ia', title: 'IA no fluxo de trabalho', note: 'Engenharia assistida por IA, skills e contexto que passa de uma ferramenta para a outra.', items: [{ name: 'Claude Code & API Anthropic', logo: 'claude' }, { name: 'OpenAI Codex & ChatGPT', logo: 'openai' }, { name: 'Gemini', logo: 'gemini' }, { name: 'Google Antigravity' }, { name: 'Agno (agentes)' }, { name: 'Groq' }, { name: 'NotebookLM' }, { name: 'Ollama' }, { name: 'Rork' }, { name: 'Vídeos com IA' }] },
  { id: 'automacao', title: 'Automação', items: [{ name: 'Python' }, { name: 'Playwright' }, { name: 'APIs REST (Google Drive, Telegram, LLMs)' }, { name: 'PowerShell & Shell' }, { name: 'Excel avançado' }] },
  { id: 'linguagens', title: 'Linguagens', items: [{ name: 'Python' }, { name: 'TypeScript' }, { name: 'JavaScript' }, { name: 'Kotlin' }, { name: 'Java' }, { name: 'SQL' }, { name: 'HTML & CSS' }] },
  { id: 'apps', title: 'Apps & web', items: [{ name: 'React' }, { name: 'React Native' }, { name: 'Expo & EAS' }, { name: 'Vite' }, { name: 'Streamlit' }, { name: 'Bootstrap' }, { name: 'GSAP & Motion' }] },
  { id: 'qualidade', title: 'Dados, testes & entrega', items: [{ name: 'SQLite' }, { name: 'PostgreSQL' }, { name: 'SQL Server' }, { name: 'pytest' }, { name: 'node:test' }, { name: 'Git, GitHub & GitLab' }, { name: 'GitHub Pages' }] },
  { id: 'ambiente', title: 'Ambiente', items: [{ name: 'VS Code' }, { name: 'IntelliJ IDEA' }, { name: 'Warp' }] },
];

export const languages = [
  { name: 'Português', level: 'Nativo', value: 5 },
  { name: 'Inglês', level: 'Intermediário', value: 3 },
  { name: 'Espanhol', level: 'Básico', value: 1 },
];

// Demonstrações de landing pages feitas com IA. Os prints ficam em public/assets/landings/.
export const landings = [
  { id: 'jazean', name: 'JAZEAN', kind: 'Café especial · loja', domain: 'jazean · estudo', description: 'Landing e loja de café de origem única: xícara 3D que gira ao arrastar, parallax, seções de terroir, torra e preparo, carrinho e versão em português.', stack: ['React', 'TypeScript', 'Tailwind', 'Three.js'] },
  { id: 'clinica', name: 'Instituto Alegrete', kind: 'Clínica · Alegrete', domain: 'instituto-alegrete · estudo', description: 'Versão sóbria e editorial para uma clínica, com especialidades, inovação, assistente virtual e agendamento.', stack: ['HTML', 'Tailwind', 'JavaScript'] },
];

// Vídeos curtos feitos com IA. Os MP4 (720p, áudio leve) e as capas ficam em public/assets/reels/.
// Para trocar um vídeo, substitua <id>.mp4 e <id>-poster.jpg e ajuste o texto aqui e nas traduções (content.reels).
export const reelSeries = {
  querol: { handle: '@querol.ai', url: 'https://www.instagram.com/querol.ai/' },
};
export const reels = [
  { id: 'estreia', series: 'querol', duration: 55, title: 'A cara nova do @querol.ai', topic: 'Estreia · identidade e personagens' },
  { id: 'dias-comuns', series: 'querol', duration: 139, title: 'O que tem por baixo de “seja apaixonada pelos seus dias comuns”', topic: 'Psicologia' },
  { id: 'paraquedas', duration: 29, title: 'Um paraquedas para a vida após a morte', topic: 'Animação para lançamento de livro', byline: 'Campanha de livro' },
  { id: 'mesa-vazia', series: 'querol', duration: 55, title: 'Você já perdeu um amigo por política?', topic: 'Recorte · A ilusão do caráter' },
  { id: 'marco-aurelio', series: 'querol', duration: 22, title: 'Seja seu próprio salvador', topic: 'Filosofia · Marco Aurélio' },
];
