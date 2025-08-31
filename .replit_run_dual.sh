#!/usr/bin/env bash
set -euo pipefail

if [ -f "pnpm-lock.yaml" ]; then PM=pnpm
elif [ -f "yarn.lock" ]; then PM=yarn
else PM=npm
fi

echo "🚀 Starting Spiral Platform with dual apps..."
echo "📦 Detected package manager: $PM"

# Install once at root
if [ "$PM" = "pnpm" ]; then
  pnpm install --frozen-lockfile || pnpm install
  pnpm add -D concurrently || true
  echo "✅ Journal dev on port 3000 → open Webview #1"
  echo "✅ Author dev on port 3001 → open Webview #2"
  echo ""
  echo "Health check commands:"
  echo "curl -s -o /dev/null -w \"%{http_code}\\n\" \"http://localhost:3000/\""
  echo "curl -s -o /dev/null -w \"%{http_code}\\n\" \"http://localhost:3001/\""
  echo ""
  
  # Start both apps with explicit ports
  PORT=3000 pnpm --filter spiral-journal dev &
  PORT=3001 pnpm --filter author-companion dev &
  
  wait
elif [ "$PM" = "yarn" ]; then
  yarn install --frozen-lockfile || yarn install
  yarn add -D concurrently || true
  echo "✅ Journal dev on port 3000 → open Webview #1"
  echo "✅ Author dev on port 3001 → open Webview #2"
  echo ""
  echo "Health check commands:"
  echo "curl -s -o /dev/null -w \"%{http_code}\\n\" \"http://localhost:3000/\""
  echo "curl -s -o /dev/null -w \"%{http_code}\\n\" \"http://localhost:3001/\""
  echo ""
  
  PORT=3000 yarn workspace spiral-journal dev &
  PORT=3001 yarn workspace author-companion dev &
  
  wait
else
  npm install --no-audit --no-fund || npm install
  npx -y concurrently >/dev/null 2>&1 || npm i -D concurrently
  echo "✅ Journal dev on port 3000 → open Webview #1"
  echo "✅ Author dev on port 3001 → open Webview #2"
  echo ""
  echo "Health check commands:"
  echo "curl -s -o /dev/null -w \"%{http_code}\\n\" \"http://localhost:3000/\""
  echo "curl -s -o /dev/null -w \"%{http_code}\\n\" \"http://localhost:3001/\""
  echo ""
  
  PORT=3000 bash -c "cd apps/spiral-journal && npm run dev" &
  PORT=3001 bash -c "cd apps/author-companion && npm run dev" &
  
  wait
fi