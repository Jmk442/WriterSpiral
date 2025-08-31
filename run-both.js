const { spawn } = require('child_process');

console.log('🚀 Starting Spiral Journal and Author Companion...\n');

const command = 'npx';
const args = [
  'concurrently',
  '"NODE_ENV=development npx tsx server/index.ts"',
  '"cd apps/author-companion && npx vite --port 3001 --host 0.0.0.0"',
  '--names', 'journal,author',
  '--prefix-colors', 'blue,purple'
];

const process = spawn(command, args, {
  stdio: 'inherit',
  shell: true
});

process.on('close', (code) => {
  console.log(`Applications exited with code ${code}`);
});

process.on('error', (error) => {
  console.error('Failed to start applications:', error);
});