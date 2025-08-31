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
    host: true,        // equivalent to 0.0.0.0
    port: 3001,
    strictPort: true,
    open: false        // prevent auto-opening localhost
  },
  preview: {
    host: true,
    port: 3001,
    strictPort: true,
  }
});