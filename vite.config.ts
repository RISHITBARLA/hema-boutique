import { fileURLToPath, URL } from 'node:url';
import { defineConfig, type PreviewServer, type ViteDevServer } from 'vite';
import react from '@vitejs/plugin-react';

// Match Netlify's /admin rewrite before Vite falls back to the shop's index.html.
function serveAdminPage({ middlewares }: ViteDevServer | PreviewServer) {
  middlewares.use((req, _res, next) => {
    req.url = req.url?.replace(/^\/admin(?=\?|$)/, '/admin/');
    next();
  });
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'storefront-origin',
      transformIndexHtml(html) {
        // Netlify sets URL to the primary site address at build time.
        const site = process.env.VITE_SITE_URL || process.env.URL || 'https://hemaas-boutique.netlify.app';
        return html.replaceAll('__SITE_ORIGIN__', new URL(site).origin);
      },
    },
    {
      name: 'admin-entry',
      configureServer: serveAdminPage,
      configurePreviewServer: serveAdminPage,
    },
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      input: ['index.html', 'admin/index.html'],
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
