# Spiral Platform - Dual Writing Applications

A monorepo containing two specialized writing applications built with accessibility and trauma-awareness at their core.

## 🎯 Applications

### Spiral Journal (Port 5000)
**Healing & reflection journaling with optional memoir export**
- Daily journaling with mood tracking
- Gentle, trauma-aware interface design
- Simple memoir export functionality
- Focus on emotional wellbeing and healing

### Author Companion (Port 3001)
**Professional manuscript companion with advanced editorial tools**
- Full manuscript import and management
- AI-powered editing and rewriting suggestions
- Podcast studio and content creation tools
- Professional export formats (PDF, EPUB, DOCX)
- Character development and story structure tools

## 📌 Feature Allocation

This repo contains two apps:

* **Spiral Journal** → healing & reflection journalling with optional memoir export
* **Author Companion** → professional manuscript companion with advanced editorial tools

👉 Full breakdown of which features live where is documented in [`FEATURE_SPLIT.md`](./FEATURE_SPLIT.md).

* Journal = calm, simple, safe space.
* Assistant = full-power workstation.
* Shared components live in `/packages/ui` with **lite vs pro** flags.
* Accessibility & Comfort tools are included in **both apps**.

## 🚀 Quick Start

### Running Spiral Journal (Main App)
```bash
npm run dev
```
Opens on http://localhost:5000

### Running Author Companion
```bash
cd apps/author-companion
npm run dev
```
Opens on http://localhost:3001

**Note**: Author Companion must be started separately from the main Spiral Journal app. Run this command in a separate terminal window.

## 🏗️ Architecture

```
/apps
   /spiral-journal       → Daily journaling + memoir export (Port 5000)
   /author-companion     → Manuscript companion + professional tools (Port 3001)
/packages
   /ui                   → Shared components (Editor, TTS, AccessibilityPanel)
   /config               → Shared Tailwind + TypeScript configurations
/client                  → Main Spiral Journal application
```

## 🎨 Design Principles

- **Accessibility First**: Full screen reader support, voice commands, focus modes
- **Trauma-Aware**: Calm colors, gentle language, safe spaces for reflection
- **Neurodivergent-Friendly**: Clean layouts, minimal cognitive load, consistent navigation
- **No Red Alerts**: Blue color scheme for active states to maintain calm environment

## 🧰 Shared Components

All apps use shared UI components from `/packages/ui`:
- **Editor**: Quill.js-based rich text editor
- **TTS**: Text-to-speech functionality
- **AccessibilityPanel**: Comprehensive accessibility settings
- **Theme System**: Consistent purple/blue color palette

## 📱 Where to Find Features

- **Simple journaling** → Spiral Journal
- **Professional editing** → Author Companion
- **Podcast creation** → Author Companion
- **Content marketing** → Author Companion
- **Memoir export** → Both apps (different complexity levels)
- **Accessibility tools** → Both apps (identical functionality)