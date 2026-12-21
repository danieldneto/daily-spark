import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 53741,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:42913',
        changeOrigin: true,
      },
    },
  },
  preview: {
    port: 53742,
  },
});
