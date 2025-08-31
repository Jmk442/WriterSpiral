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
    },
  },
  server: {
    port: 3001,
    host: '0.0.0.0',
  },
});