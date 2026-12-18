import { defineConfig } from 'vite';

const target = process.env.VITE_TARGET || 'local';
const base = target === 'pages' ? '/ntsa-kenya-services/' : './';

export default defineConfig({
  root: 'app',
  publicDir: '../public',
  base,
  build: {
    outDir: '../dist',
    emptyOutDir: true
  }
});