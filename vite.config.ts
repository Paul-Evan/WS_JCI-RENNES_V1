import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig(({ isSsrBuild }) => ({
  resolve: {
    alias: {
      '@route-pages': fileURLToPath(
        new URL(
          isSsrBuild ? './src/config/pages.server.ts' : './src/config/pages.browser.ts',
          import.meta.url,
        ),
      ),
    },
  },
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    strictPort: true,
    host: '127.0.0.1',
    fs: {
      deny: [
        '**/ressources/**',
        '**/resources/**',
        '**/docs/**',
        '**/.env*',
        '**/backend/**',
        '**/tmp/**',
      ],
    },
    proxy: { '/api': { target: 'http://127.0.0.1:3001', changeOrigin: false } },
  },
  build: {
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: (id: string) =>
          id.includes('node_modules') && /react|scheduler/.test(id) ? 'react-vendor' : undefined,
      },
    },
  },
}));
