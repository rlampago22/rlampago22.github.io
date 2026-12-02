import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import darkTheme from './scripts/postcss-dark-theme.js';

// Vite rewrites the entry <script> and drops blocking="render"; this puts it back on the built module scripts,
// so each page's first frame already has React's content (the page-to-page view transition snapshots that frame).
const renderBlockingEntry = () => ({
  name: 'render-blocking-entry',
  enforce: 'post',
  transformIndexHtml: html => html.replace(/<script type="module" crossorigin src=/g, '<script type="module" crossorigin blocking="render" src='),
});

// Two pages: the portfolio and the AprovaAI case study. The case study lives under /projetos/
// because /aprovaai/ on the same domain already belongs to the app itself.
export default defineConfig({
  plugins: [react(), renderBlockingEntry()], base: './', css: { postcss: { plugins: [darkTheme()] } },
  build: { rollupOptions: { input: { main: 'index.html', aprovaai: 'projetos/aprovaai/index.html' } } },
});
