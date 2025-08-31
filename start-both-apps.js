#!/usr/bin/env node

const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting both Spiral Journal and Author Companion...\n');

// Start Spiral Journal (main app)
const journalProcess = spawn('npm', ['run', 'dev:journal'], {
  stdio: 'pipe',
  shell: true
});

journalProcess.stdout.on('data', (data) => {
  console.log(`[JOURNAL] ${data.toString().trim()}`);
});

journalProcess.stderr.on('data', (data) => {
  console.error(`[JOURNAL ERROR] ${data.toString().trim()}`);
});

// Start Author Companion
const authorProcess = spawn('npm', ['run', 'dev:author'], {
  stdio: 'pipe',  
  shell: true
});

authorProcess.stdout.on('data', (data) => {
  console.log(`[AUTHOR] ${data.toString().trim()}`);
});

authorProcess.stderr.on('data', (data) => {
  console.error(`[AUTHOR ERROR] ${data.toString().trim()}`);
});

// Handle process cleanup
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down both applications...');
  journalProcess.kill('SIGINT');
  authorProcess.kill('SIGINT');
  process.exit(0);
});

console.log('✅ Both applications started!');
console.log('📝 Spiral Journal: http://localhost:5000');
console.log('✍️  Author Companion: http://localhost:3001');