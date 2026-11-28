import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves the site from /rsp-enterprises-website/.
// When hosting on a domain root (e.g. www.rspenterprises.net), build with BASE_PATH=/.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/rsp-enterprises-website/',
  plugins: [react()],
  // three.js (the 3D hero) is one large file, but it loads separately after the page is up.
  build: { chunkSizeWarningLimit: 700 },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
});
