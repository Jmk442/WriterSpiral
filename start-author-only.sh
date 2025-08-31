#!/bin/bash

echo "🧹 Cleaning up any existing author companion processes..."
pkill -f "vite.*3001" 2>/dev/null || true
sleep 2

echo ""
echo "✍️  Starting Author Companion only..."
echo "✍️  Available at: http://localhost:3001"
echo ""

cd apps/author-companion
npx vite --port 3001 --host 0.0.0.0