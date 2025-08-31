import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// In-memory storage for demo
let manuscripts = [];
let characters = [];
let chapters = [];
let nextId = 1;

// Manuscript API Routes
app.get('/api/manuscripts', (req, res) => {
  res.json(manuscripts);
});

app.post('/api/manuscripts', (req, res) => {
  const { title, description, genre } = req.body;
  const manuscript = {
    id: nextId++,
    title: title || 'Untitled Manuscript',
    description: description || '',
    genre: genre || 'Fiction',
    wordCount: 0,
    status: 'draft',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  manuscripts.push(manuscript);
  res.status(201).json(manuscript);
});

app.get('/api/manuscripts/:id', (req, res) => {
  const manuscript = manuscripts.find(m => m.id === parseInt(req.params.id));
  if (!manuscript) {
    return res.status(404).json({ message: 'Manuscript not found' });
  }
  res.json(manuscript);
});

app.put('/api/manuscripts/:id', (req, res) => {
  const manuscript = manuscripts.find(m => m.id === parseInt(req.params.id));
  if (!manuscript) {
    return res.status(404).json({ message: 'Manuscript not found' });
  }
  
  const { title, description, genre, content, wordCount } = req.body;
  manuscript.title = title || manuscript.title;
  manuscript.description = description || manuscript.description;
  manuscript.genre = genre || manuscript.genre;
  manuscript.content = content || manuscript.content;
  manuscript.wordCount = wordCount || manuscript.wordCount;
  manuscript.updatedAt = new Date().toISOString();
  
  res.json(manuscript);
});

// Character Development API
app.get('/api/characters', (req, res) => {
  res.json(characters);
});

app.post('/api/characters', (req, res) => {
  const { name, role, description, backstory } = req.body;
  const character = {
    id: nextId++,
    name: name || 'Unnamed Character',
    role: role || 'Supporting',
    description: description || '',
    backstory: backstory || '',
    createdAt: new Date().toISOString()
  };
  characters.push(character);
  res.status(201).json(character);
});

// Chapter Management API
app.get('/api/chapters', (req, res) => {
  const manuscriptId = req.query.manuscriptId;
  let result = chapters;
  if (manuscriptId) {
    result = chapters.filter(c => c.manuscriptId === parseInt(manuscriptId));
  }
  res.json(result);
});

app.post('/api/chapters', (req, res) => {
  const { title, content, manuscriptId, order } = req.body;
  const chapter = {
    id: nextId++,
    title: title || 'New Chapter',
    content: content || '',
    manuscriptId: manuscriptId || 1,
    order: order || chapters.length + 1,
    wordCount: (content || '').split(' ').length,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  chapters.push(chapter);
  res.status(201).json(chapter);
});

app.put('/api/chapters/:id', (req, res) => {
  const chapter = chapters.find(c => c.id === parseInt(req.params.id));
  if (!chapter) {
    return res.status(404).json({ message: 'Chapter not found' });
  }
  
  const { title, content, order } = req.body;
  chapter.title = title || chapter.title;
  chapter.content = content || chapter.content;
  chapter.order = order || chapter.order;
  chapter.wordCount = (content || chapter.content).split(' ').length;
  chapter.updatedAt = new Date().toISOString();
  
  res.json(chapter);
});

// AI Rewriting Suggestions API (mock responses)
app.post('/api/rewrite', (req, res) => {
  const { text, style } = req.body;
  
  // Mock AI rewrite suggestions
  const suggestions = [
    `${style === 'formal' ? 'Furthermore,' : 'So,'} here's a rewritten version: ${text.replace(/\b\w/g, l => l.toUpperCase())}`,
    `Alternative approach: ${text.split('').reverse().join('').split(' ').reverse().join(' ')}`,
    `${style === 'creative' ? 'Imaginatively speaking:' : 'Revised text:'} ${text.replace(/\./g, '!')}`
  ];
  
  res.json({
    original: text,
    suggestions: suggestions,
    style: style || 'general'
  });
});

// Content Studio API
app.post('/api/content/podcast', (req, res) => {
  const { manuscript, episodeLength } = req.body;
  
  const podcastScript = {
    title: `Podcast Episode: ${manuscript.title}`,
    duration: episodeLength || '30 minutes',
    script: `Welcome to our podcast! Today we're discussing "${manuscript.title}". 
    
[Intro Music]

Host: Today's episode explores the fascinating world of ${manuscript.genre} through the lens of "${manuscript.title}".

[Content sections would be generated here based on manuscript chapters]

Host: That's all for today's episode. Thank you for listening!

[Outro Music]`,
    segments: [
      { type: 'intro', duration: '2 minutes', content: 'Welcome and episode introduction' },
      { type: 'main', duration: '25 minutes', content: 'Main content discussion' },
      { type: 'outro', duration: '3 minutes', content: 'Closing remarks and credits' }
    ],
    createdAt: new Date().toISOString()
  };
  
  res.json(podcastScript);
});

app.post('/api/content/youtube', (req, res) => {
  const { manuscript, videoStyle } = req.body;
  
  const youtubeOutline = {
    title: `${manuscript.title} - ${videoStyle} Style Video`,
    description: `Exploring the themes and characters of "${manuscript.title}"`,
    outline: [
      { timestamp: '0:00', section: 'Hook & Introduction', description: 'Grab viewer attention' },
      { timestamp: '0:30', section: 'Context Setting', description: 'Introduce the main topic' },
      { timestamp: '2:00', section: 'Main Content', description: 'Deep dive into key points' },
      { timestamp: '8:00', section: 'Call to Action', description: 'Engage viewers' },
      { timestamp: '9:00', section: 'Outro', description: 'Closing and next steps' }
    ],
    tags: ['writing', 'literature', manuscript.genre.toLowerCase(), 'author', 'storytelling'],
    estimatedLength: '10 minutes',
    createdAt: new Date().toISOString()
  };
  
  res.json(youtubeOutline);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Start server
const port = process.env.PORT || 3001;
app.listen(port, '0.0.0.0', () => {
  console.log(`🖋️ Writer's Assistant Server running on port ${port}`);
});