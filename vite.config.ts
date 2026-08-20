import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        /*
         * Vendor chunks, so a dependency upgrade does not invalidate the whole
         * app bundle in users' caches.
         *
         * `motion` is deliberately NOT listed. Forcing it into a named chunk
         * made Rollup treat it as a shared vendor dependency and hoist it into
         * the entry's static import graph — so it was preloaded on every page
         * even though its only importers are the two lazy chunks in
         * components/reactbits. Leaving it unassigned lets Rollup put it where
         * it is actually used, off the critical path.
         */
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (id.includes('react-router')) return 'vendor-router';
          if (id.includes('i18next')) return 'vendor-i18n';
          if (id.includes('/react/') || id.includes('/react-dom/')) return 'vendor-react';
        },
      },
    },
  },
});
