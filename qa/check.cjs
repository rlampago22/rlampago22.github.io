// End-to-end check of the portfolio. Runs against a dev server or `npm run preview`:
//   node qa/check.cjs [base-url]          (default http://localhost:4174/)
// Needs playwright-core (or playwright) with Chromium; point PLAYWRIGHT_CORE at it if it is not installed in the project.
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');

const base = (process.argv[2] || 'http://localhost:4174/').replace(/\/?$/, '/');

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
  // Skip the opening animation; it has its own check at the end.
  await context.addInitScript(() => { try { sessionStorage.setItem('portfolio-intro-seen', '1'); } catch {} });
  const page = await context.newPage();
  const checks = [];
  const errors = [];
  const check = (condition, label) => { if (!condition) throw new Error(`FALHOU: ${label}`); checks.push(label); console.log(`ok  ${label}`); };
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });

  try {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${base}?lang=pt`);
    await page.evaluate(() => localStorage.removeItem('portfolio-motion'));
    await page.reload();

    // Mobile menu
    await page.getByRole('button', { name: 'Abrir menu', exact: true }).click();
    const nav = page.getByRole('navigation', { name: 'Principal' });
    check(await nav.isVisible(), 'Menu móvel abre');
    check(await nav.getByRole('link', { name: 'Laboratório' }).isVisible() && await nav.getByRole('link', { name: 'Vídeos' }).isVisible(), 'Menu móvel lista Laboratório e Vídeos');
    await nav.getByRole('link', { name: 'Projetos', exact: true }).click();
    check(!await nav.isVisible(), 'Menu móvel fecha ao navegar');

    // Projects and filter
    const cards = page.locator('.project-card');
    check(await cards.count() === 8, 'Mostra os oito projetos');
    const agents = page.getByRole('group', { name: 'Filtrar projetos' }).getByRole('button', { name: /Agentes de IA/ });
    await agents.click();
    const agentCount = Number(await agents.locator('span').textContent());
    check(await agents.getAttribute('aria-pressed') === 'true', 'Filtro marca a categoria escolhida');
    check(await page.locator('.project-card:not([data-dim])').count() === agentCount && await page.locator('.project-card[data-dim]').count() === 8 - agentCount, 'Filtro esmaece só os projetos de fora');
    check((await page.locator('.projects-count b').textContent()) === String(agentCount).padStart(2, '0'), 'Contador acompanha o filtro');
    await page.getByRole('group', { name: 'Filtrar projetos' }).getByRole('button', { name: /Todos/ }).click();
    check(await page.locator('.project-card[data-dim]').count() === 0, 'Filtro "Todos" mostra tudo');

    // Folders
    const firstFolder = page.locator('.folder-toggle').first();
    await firstFolder.click();
    check(await firstFolder.getAttribute('aria-expanded') === 'true', 'Pasta abre por clique');
    await firstFolder.focus();
    await firstFolder.press('Enter');
    check(await firstFolder.getAttribute('aria-expanded') === 'false', 'Pasta fecha pelo teclado');

    // Project dialog
    await page.getByRole('button', { name: 'Conhecer projeto Handoff entre agentes', exact: true }).click();
    const dialog = page.getByRole('dialog');
    check(await dialog.isVisible(), 'Detalhes do projeto abrem');
    const repoLinks = await dialog.locator('a[href*="github.com"]').evaluateAll(links => links.map(link => link.href));
    check(repoLinks.length >= 2, 'Handoff mostra os dois repositórios');
    await page.keyboard.press('Escape');
    check(!await dialog.isVisible(), 'Escape fecha os detalhes');

    // Screenshot decks and gallery
    for (const [title, total] of [['LifeOS', 3], ['Usina Nuclear', 4]]) {
      await page.getByRole('button', { name: `Ver as telas do ${title}`, exact: true }).click();
      check(await dialog.isVisible(), `Telas do ${title} abrem o detalhe`);
      const thumbs = dialog.locator('.shot-gallery-thumbs button');
      check(await thumbs.count() === total, `${title} tem ${total} telas`);
      await thumbs.nth(1).click();
      check((await dialog.locator('.shot-gallery-count').textContent()) === `Tela 2 de ${total}`, `Galeria do ${title} troca de tela`);
      await page.waitForFunction(() => { const img = document.querySelector('.shot-gallery-stage img'); return img && img.complete && img.naturalWidth > 0; });
      check(await dialog.locator('.shot-gallery-stage img').getAttribute('alt') !== '', `Tela do ${title} tem texto alternativo`);
      await page.keyboard.press('Escape');
    }

    // Command palette
    await page.keyboard.press('Control+k');
    const combo = page.getByRole('combobox');
    check(await combo.isVisible(), 'Ctrl+K abre a paleta de comandos');
    await combo.fill('usina');
    check(await page.getByRole('option').count() >= 1, 'Paleta encontra o projeto');
    await page.keyboard.press('Enter');
    // The palette closes first and the project opens right after it.
    check(await dialog.filter({ hasText: 'Usina Nuclear' }).waitFor({ timeout: 3000 }).then(() => true, () => false), 'Enter na paleta abre o projeto');
    await page.keyboard.press('Escape');
    await page.keyboard.press('Control+k');
    await combo.fill('ingles');
    check(await page.getByRole('option', { name: /English/ }).count() === 1, 'Paleta ignora acentos e acha idiomas');
    await page.keyboard.press('Escape');
    check(!await combo.isVisible(), 'Escape fecha a paleta');

    // Lab demo and terminal
    await page.getByRole('button', { name: 'Simular passagem de contexto', exact: true }).click();
    check(await page.getByRole('button', { name: 'Claude', exact: true }).getAttribute('aria-pressed') === 'true', 'Handoff altera o modelo demonstrativo');
    await page.getByRole('button', { name: 'Prefere explorar pelo terminal?', exact: true }).click();
    await page.getByRole('textbox', { name: 'Comando do terminal' }).fill('<img src=x onerror=alert(1)>');
    await page.getByRole('button', { name: 'Executar comando', exact: true }).click();
    check(await page.locator('.terminal-output img').count() === 0, 'Terminal trata comandos como texto');
    await page.getByRole('button', { name: 'stack', exact: true }).click();
    check((await page.locator('.terminal-output').textContent()).includes('TypeScript'), 'Terminal responde aos comandos');
    await page.locator('.terminal-shortcuts button').nth(3).click(); // 'contact', named in the page language
    const terminalText = await page.locator('.terminal-output').textContent();
    check(terminalText.includes('marcusjr2204@gmail.com') && terminalText.includes('unipampa.edu.br'), 'Terminal lista os dois e-mails');

    // Contact: both e-mails, copy, WhatsApp form
    const contact = page.locator('#contato');
    check(await contact.locator('a[href="mailto:marcusjr2204@gmail.com"]').isVisible() && await contact.locator('a[href="mailto:marcusquerol.aluno@unipampa.edu.br"]').isVisible(), 'Contato mostra os dois e-mails');
    await contact.getByRole('button', { name: 'Copiar e-mail: marcusjr2204@gmail.com' }).click();
    check(await page.evaluate(() => navigator.clipboard.readText()) === 'marcusjr2204@gmail.com', 'Copiar e-mail copia o endereço pessoal');
    await page.getByRole('textbox', { name: 'Como posso te chamar?' }).fill('Teste de interface');
    await page.getByRole('textbox', { name: 'O que vamos tirar do papel?' }).fill('Uma ideia com acentos & contexto.');
    await page.evaluate(() => { window.__openedURL = ''; window.open = url => { window.__openedURL = url; return null; }; });
    await page.getByRole('button', { name: 'Continuar no WhatsApp', exact: true }).click();
    const target = await page.evaluate(() => window.__openedURL);
    check(target.startsWith('https://wa.me/5553999357192?text=') && decodeURIComponent(target).includes('Uma ideia com acentos & contexto.'), 'Formulário prepara a mensagem correta sem enviar');

    // Motion controls
    await page.getByRole('button', { name: 'Pausar animações', exact: true }).first().click();
    check(await page.locator('html').getAttribute('data-motion') === 'paused', 'Controle pausa animações');
    await page.reload();
    check(await page.locator('html').getAttribute('data-motion') === 'running', 'Nova visita inicia as animações automaticamente');

    // Layout at every width, every image
    for (const width of [320, 390, 700, 768, 900, 1024, 1120, 1280, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(150);
      check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Sem rolagem horizontal em ${width}px`);
      const wrapped = await page.evaluate(() => [...document.querySelectorAll('.navigation a')].filter(a => a.offsetParent && a.getClientRects().length > 1).length);
      check(wrapped === 0, `Cabeçalho sem quebra de linha em ${width}px`);
    }
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } });
    await page.waitForLoadState('networkidle');
    const missing = await page.locator('img').evaluateAll(images => images.filter(image => image.complete && image.naturalWidth === 0).map(image => image.src));
    check(missing.length === 0, 'Todas as imagens carregam');

    // AprovaAI case study
    await page.goto(`${base}projetos/aprovaai/?lang=pt`);
    check(await page.getByRole('heading', { level: 1 }).isVisible(), 'Estudo de caso do AprovaAI abre');
    check(await page.locator('a[href$="#projetos"]').count() >= 1, 'Estudo de caso volta para os projetos');

    // Opening animation on a first visit
    const fresh = await browser.newPage();
    await fresh.goto(`${base}?lang=pt`);
    check(await fresh.getByRole('dialog', { name: 'Abertura do portfólio' }).isVisible(), 'Abertura aparece na primeira visita');
    await fresh.close();

    check(errors.length === 0, `Sem erros JavaScript${errors.length ? `: ${errors.join(' | ')}` : ''}`);
    console.log(`\n${checks.length} verificações passaram.`);
  } catch (error) {
    console.error(error.message);
    if (errors.length) console.error('Erros na página:', errors);
    await page.screenshot({ path: 'qa/failure.png' }).catch(() => {});
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
})();
