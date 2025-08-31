#!/usr/bin/env node

import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🚀 Starting Writer\'s Assistant application...\n');

// Start backend server
const backend = spawn('node', ['index.js'], {
  cwd: path.join(__dirname, 'apps/writers-assistant-server'),
  stdio: 'inherit',
  env: { ...process.env, PORT: '3001' }
});

// Start frontend development server  
const frontend = spawn('npm', ['run', 'dev'], {
  cwd: path.join(__dirname, 'apps/writers-assistant'),
  stdio: 'inherit',
  shell: true
});

// Handle process cleanup
const cleanup = () => {
  console.log('\n🛑 Shutting down Writer\'s Assistant...');
  backend.kill();
  frontend.kill();
  process.exit(0);
};

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);

backend.on('error', (err) => {
  console.error('❌ Backend error:', err);
});

frontend.on('error', (err) => {
  console.error('❌ Frontend error:', err);
});

console.log('✅ Backend started on port 3001');
console.log('✅ Frontend started on port 3000');
console.log('\n📝 Writer\'s Assistant is running!');
console.log('🌐 Frontend: http://localhost:3000');
console.log('🔌 Backend API: http://localhost:3001/api');
console.log('\nPress Ctrl+C to stop both services\n');