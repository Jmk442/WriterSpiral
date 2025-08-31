import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: false, limit: '50mb' }));

// CORS middleware for Replit
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Simple journal storage (in-memory for now)
let entries = [];
let nextId = 1;

// API Routes for Spiral Journal
app.get('/api/entries', (req, res) => {
  res.json(entries);
});

app.post('/api/entries', (req, res) => {
  const { title, content, mood } = req.body;
  const entry = {
    id: nextId++,
    title: title || 'New Entry',
    content: content || '',
    mood: mood || 'neutral',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  entries.push(entry);
  res.status(201).json(entry);
});

app.get('/api/entries/:id', (req, res) => {
  const entry = entries.find(e => e.id === parseInt(req.params.id));
  if (!entry) {
    return res.status(404).json({ message: 'Entry not found' });
  }
  res.json(entry);
});

app.put('/api/entries/:id', (req, res) => {
  const entry = entries.find(e => e.id === parseInt(req.params.id));
  if (!entry) {
    return res.status(404).json({ message: 'Entry not found' });
  }
  
  const { title, content, mood } = req.body;
  entry.title = title || entry.title;
  entry.content = content || entry.content;
  entry.mood = mood || entry.mood;
  entry.updatedAt = new Date().toISOString();
  
  res.json(entry);
});

app.delete('/api/entries/:id', (req, res) => {
  const index = entries.findIndex(e => e.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: 'Entry not found' });
  }
  
  entries.splice(index, 1);
  res.status(204).send();
});

// Export memoir data
app.get('/api/memoir/export', (req, res) => {
  const memoir = {
    title: 'My Life Story',
    entries: entries.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)),
    exportedAt: new Date().toISOString()
  };
  res.json(memoir);
});

// Serve static files from dist in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

// Start server
const port = process.env.PORT || 3000;
app.listen(port, '0.0.0.0', () => {
  console.log(`🌀 Spiral Journal server running on port ${port}`);
});