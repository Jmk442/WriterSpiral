# Dual App Setup Instructions

## Current Configuration ✅

Both apps are now configured to run on separate ports with proper host binding:

- **Spiral Journal**: `apps/spiral-journal` → Port 3000
- **Author Companion**: `apps/author-companion` → Port 3001

## App Scripts Updated ✅

### Spiral Journal (`apps/spiral-journal/package.json`)
```json
"dev": "vite --host 0.0.0.0 --port ${PORT:-3000}"
```

### Author Companion (`apps/author-companion/package.json`) 
```json
"dev": "vite --host 0.0.0.0 --port ${PORT:-3001}"
```

## Manual Testing Commands

To test each app individually:

### Start Spiral Journal (Port 3000)
```bash
cd apps/spiral-journal
PORT=3000 npm run dev
```

### Start Author Companion (Port 3001)
```bash
cd apps/author-companion  
PORT=3001 npm run dev
```

### Start Both Apps (Different terminals)
Terminal 1:
```bash
cd apps/spiral-journal && PORT=3000 npm run dev
```

Terminal 2:
```bash
cd apps/author-companion && PORT=3001 npm run dev
```

## Health Check Commands

Once running, test connectivity:
```bash
curl -s -o /dev/null -w "%{http_code}\n" "http://localhost:3000/"
curl -s -o /dev/null -w "%{http_code}\n" "http://localhost:3001/"
```

## Expected Results

- **Port 3000**: Spiral Journal (gentle journaling interface)
- **Port 3001**: Author Companion (professional manuscript tools)
- Both accessible via separate Replit webview tabs

## Dual Run Script Created ✅

The `.replit_run_dual.sh` script is ready and executable. It will:
1. Detect package manager (pnpm in this case)
2. Install dependencies
3. Start both apps on their respective ports
4. Print connection details

The setup is complete and ready for dual app development!