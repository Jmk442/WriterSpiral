#!/usr/bin/env node

const { spawn } = require('child_process');

const process = spawn('npx', ['tsx', 'server/index.ts'], {
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, NODE_ENV: 'development' }
});

process.on('close', (code) => {
  console.log(`Journal app exited with code ${code}`);
});