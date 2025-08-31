#!/bin/bash

echo "🧹 Cleaning up any existing processes..."
pkill -f "tsx server/index.ts" 2>/dev/null || true
pkill -f "vite.*3001" 2>/dev/null || true
sleep 2

echo ""
echo "🚀 Starting Spiral Journal and Author Companion..."
echo "📝 Spiral Journal will be available at: http://localhost:5000"
echo "✍️  Author Companion will be available at: http://localhost:3001"
echo ""

# Start both applications using concurrently
npx concurrently \
  --names "journal,author" \
  --prefix-colors "blue,purple" \
  --kill-others-on-fail \
  "NODE_ENV=development npx tsx server/index.ts" \
  "cd apps/author-companion && npx vite --port 3001 --host 0.0.0.0"