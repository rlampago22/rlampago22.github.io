import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import darkTheme from './scripts/postcss-dark-theme.js';

// Two pages: the portfolio and the AprovaAI case study. The case study lives under /projetos/
// because /aprovaai/ on the same domain already belongs to the app itself.
export default defineConfig({
  plugins: [react()], base: './', css: { postcss: { plugins: [darkTheme()] } },
  build: { rollupOptions: { input: { main: 'index.html', aprovaai: 'projetos/aprovaai/index.html' } } },
});
