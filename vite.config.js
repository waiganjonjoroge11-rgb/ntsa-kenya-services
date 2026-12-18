import { defineConfig } from 'vite';
export default defineConfig({
  // GitHub Pages serves this repository under /ntsa-kenya-services/.
  // Capacitor and local previews use relative asset paths.
  base: process.env.GITHUB_ACTIONS === 'true' ? '/ntsa-kenya-services/' : './'
});