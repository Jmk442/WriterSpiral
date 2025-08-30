# Feature Allocation Guide

## Spiral Journal (Port 5000) - Healing & Reflection
*Calm, simple, safe space for daily journaling*

### Core Features
- ✅ Daily journal entry creation
- ✅ Mood tracking with gentle emojis
- ✅ Simple tag system
- ✅ Memoir export (chronological compilation)
- ✅ Entry history and browsing
- ✅ Word count tracking

### Interface Design
- ✅ Trauma-aware color scheme (blues/greens, no reds)
- ✅ Gentle prompts for reflection
- ✅ Simple textarea-based writing
- ✅ Minimal cognitive load
- ✅ Healing-focused language

### Shared Accessibility Tools
- ✅ Accessibility Panel (full featured)
- ✅ Focus Mode
- ✅ Text-to-speech (TTS)
- ✅ Voice commands
- ✅ Theme customization

---

## Author Companion (Port 3001) - Professional Writing
*Full-power workstation for manuscript development*

### Manuscript Management
- ✅ Full manuscript import (.txt, .docx, .pdf)
- ✅ Auto-chapter splitting
- ✅ Chapter organization and navigation
- ✅ Professional export formats (PDF, EPUB, DOCX)
- ✅ Version history management

### AI-Powered Editing
- ✅ Side-by-side editing interface
- ✅ AI rewriting suggestions
- ✅ Chapter analysis and feedback
- ✅ Writing style analysis
- ✅ Flow and structure improvements

### Content Creation Studio
- ✅ **Podcast Studio**: AI-hosted podcast generation from chapters
- ✅ **YouTube Studio**: Script creation for video content
- ✅ **Content Studio**: Blog posts, social media, newsletters
- ✅ Multiple host personalities and conversation styles

### Story Development Tools
- ✅ Advanced mind mapping with relationships
- ✅ Character development profiles
- ✅ Timeline management
- ✅ Plot structure analysis
- ✅ Theme and motif tracking

### Professional Features
- ✅ Chapter templates and structures
- ✅ Writing prompts and exercises
- ✅ Reading level analysis
- ✅ Professional formatting options
- ✅ Advanced text analysis

### Shared Accessibility Tools
- ✅ Accessibility Panel (identical to Journal)
- ✅ Focus Mode
- ✅ Text-to-speech (TTS)
- ✅ Voice commands
- ✅ Theme customization

---

## Shared Infrastructure

### UI Components (`/packages/ui`)
- **Editor**: Quill.js rich text editor
- **TTS**: Text-to-speech functionality
- **AccessibilityPanel**: Full accessibility settings
- **Button, Card, etc.**: Base UI primitives

### Configuration (`/packages/config`)
- **Tailwind Config**: Shared design system
- **TypeScript Config**: Common compilation settings

---

## Design Philosophy

### Spiral Journal
- **Purpose**: Emotional healing and daily reflection
- **Audience**: Individuals processing trauma, seeking gentle self-reflection
- **Design**: Minimal, calming, safety-focused
- **Features**: Simple but complete journaling with memoir potential

### Author Companion
- **Purpose**: Professional manuscript development
- **Audience**: Authors, writers, content creators
- **Design**: Feature-rich, powerful, efficiency-focused
- **Features**: Complete writing toolkit with AI assistance

Both apps maintain the same accessibility standards and trauma-aware design principles, but with different complexity levels appropriate to their audiences.