import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    // In dev the chat proxy (server/index.js, `npm run dev:server`) runs
    // alongside Vite; same-origin /api/* calls are forwarded to it.
    proxy: {
      '/api': {
        target: 'http://localhost:8787',
        changeOrigin: true,
      },
    },
  },
});
