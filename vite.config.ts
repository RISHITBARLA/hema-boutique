import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            /[\\/]node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom)[\\/]/.test(
              id,
            )
          ) {
            return 'react-vendor';
          }
          if (
            /[\\/]node_modules[\\/](motion|motion-dom|motion-utils|framer-motion)[\\/]/.test(
              id,
            )
          ) {
            return 'motion-vendor';
          }
          if (/[\\/]node_modules[\\/]@sanity[\\/]/.test(id)) {
            return 'sanity-vendor';
          }
          if (/[\\/]node_modules[\\/]lucide-react[\\/]/.test(id)) {
            return 'icons-vendor';
          }
          return undefined;
        },
      },
    },
  },
});
