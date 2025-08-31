#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

const process = spawn('npm', ['run', 'dev'], {
  cwd: path.join(__dirname, 'apps', 'author-companion'),
  stdio: 'inherit',
  shell: true
});

process.on('close', (code) => {
  console.log(`Author Companion exited with code ${code}`);
});