import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@spiral/ui': path.resolve(__dirname, '../../packages/ui'),
      '@spiral/config': path.resolve(__dirname, '../../packages/config'),
      '@spiral/shared': path.resolve(__dirname, '../../packages/shared'),
    },
  },
  server: {
    host: true,
    port: 3000,
    strictPort: true,
    open: false
  },
  preview: {
    host: true,
    port: 3000,
    strictPort: true,
  }
});