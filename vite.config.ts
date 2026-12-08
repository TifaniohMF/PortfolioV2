import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig(({ command }) => ({
  plugins: [react()],
  build: {
    // Utiliser esbuild plutôt que Lightning CSS, absent sur Android ARM 32 bits.
    cssMinify: 'esbuild',
  },
  resolve: {
    alias: {
      '@': projectRoot,
    },
  },
  // En développement, servir directement à la racine.
  // En production, conserver le chemin GitHub Pages du dépôt.
  base:
    command === 'serve'
      ? '/'
      : process.env.VERCEL
        ? '/'
        : '/PortfolioV2/',
  build: {
    // Utiliser esbuild plutôt que Lightning CSS pour le CSS de production.
    cssMinify: 'esbuild',
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
  },
}));
