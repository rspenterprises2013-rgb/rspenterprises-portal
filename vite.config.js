import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Site is hosted at the root of rspenterprises.net (Cloudflare).
export default defineConfig({
  base: '/',
  plugins: [react()],
  // three.js (the 3D hero) is one large file, but it loads separately after the page is up.
  build: { chunkSizeWarningLimit: 700 },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
});
