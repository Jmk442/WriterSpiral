#!/bin/bash
echo "🚀 Starting both Spiral Journal (port 3000) and Author Companion (port 3001)..."
npx concurrently \
  --names "journal,author" \
  --prefix-colors "blue,purple" \
  --kill-others-on-fail \
  "cd apps/journal && npm run dev" \
  "cd apps/author && npm run dev"