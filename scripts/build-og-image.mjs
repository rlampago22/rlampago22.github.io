// Renders the link-preview cards (1200 × 630) that WhatsApp, LinkedIn and others show when a page is shared:
// scripts/og-card.html → public/assets/og.jpg (portfolio) and scripts/og-aprovaai.html → public/assets/og-aprovaai.jpg.
// Uses Playwright's Chromium: set PLAYWRIGHT_CORE to the playwright-core folder if it is not installed in this project.
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const cards = [
  ['scripts/og-card.html', 'public/assets/og.jpg'],
  ['scripts/og-aprovaai.html', 'public/assets/og-aprovaai.jpg'],
];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [source, target] of cards) {
  await page.goto(pathToFileURL(path.join(root, source)).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(root, target), type: 'jpeg', quality: 88 });
  console.log(target);
}
await browser.close();
