# Monorepo Development Scripts

Since the root package.json cannot be modified, use these commands to run the applications:

## Individual Apps
```bash
# Start Journal App (port 3000)
./scripts/start-journal.sh

# Start Author Companion (port 3001)  
./scripts/start-author.sh
```

## Both Apps Together
```bash
# Start both apps simultaneously
./scripts/start-all.sh
```

## Alternative Commands
```bash
# Journal App
cd apps/journal && npm run dev

# Author Companion
cd apps/author && npm run dev
```

## Ports
- **Spiral Journal**: http://localhost:3000
- **Author Companion**: http://localhost:3001