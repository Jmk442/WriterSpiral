#!/bin/bash

echo "🧹 Cleaning up any existing journal processes..."
pkill -f "tsx server/index.ts" 2>/dev/null || true
sleep 2

echo ""
echo "📝 Starting Spiral Journal only..."
echo "📝 Available at: http://localhost:5000"
echo ""

NODE_ENV=development npx tsx server/index.ts