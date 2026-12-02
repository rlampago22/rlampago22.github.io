// Renders scripts/og-card.html to public/assets/og.jpg (1200 × 630), the image shown when the site's link is shared.
// Uses Playwright's Chromium: set PLAYWRIGHT_CORE to the playwright-core folder if it is not installed in this project.
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(pathToFileURL(path.join(root, 'scripts/og-card.html')).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: path.join(root, 'public/assets/og.jpg'), type: 'jpeg', quality: 88 });
await browser.close();
console.log('public/assets/og.jpg');
