#!/usr/bin/env node

import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('🚀 Starting Spiral Journal and Author Companion...\n');

// Start both applications using concurrently
const concurrentlyCmd = spawn('npx', [
  'concurrently',
  '--names', 'journal,author',
  '--prefix-colors', 'blue,purple',
  '--kill-others-on-fail',
  '"NODE_ENV=development npx tsx server/index.ts"',
  '"cd apps/author-companion && npx vite --port 3001 --host 0.0.0.0"'
], {
  stdio: 'inherit',
  shell: true,
  cwd: __dirname
});

concurrentlyCmd.on('error', (error) => {
  console.error('❌ Failed to start applications:', error.message);
  process.exit(1);
});

concurrentlyCmd.on('close', (code) => {
  console.log(`\n📱 Applications exited with code ${code}`);
  process.exit(code);
});

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down applications...');
  concurrentlyCmd.kill('SIGINT');
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Terminating applications...');
  concurrentlyCmd.kill('SIGTERM');
});