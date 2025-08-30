# Spiral Monorepo - AI-Powered Writing Platform

## Overview

The Spiral platform has evolved from a single memoir writing app into a comprehensive monorepo containing two specialized writing applications that share common UI components and configurations. This architecture provides focused experiences for different writing needs while maintaining consistency and accessibility across both platforms.

**Spiral Journal**: Daily journaling with memoir export capabilities, designed for personal reflection, healing, and wellbeing.

**Author Companion**: Professional manuscript development with side-by-side editing, AI-powered rewriting, and content creation tools for podcasts and videos.

## User Preferences

- Preferred communication style: Simple, everyday language
- Accessibility-first design with neurodivergent-friendly interfaces
- No dropdown menus covering text content - use dedicated popup modals instead
- Calm color schemes (avoid red flashing/pulsing) - use blue for active states
- Navigation duplication at top and bottom to prevent death scrolling
- Clean, organized layouts with minimal cognitive load

## Monorepo Architecture

### Package Structure
```
/apps
   /spiral-journal       → Daily journaling + memoir export
   /author-companion     → Manuscript companion + professional tools
/packages
   /ui                   → Shared components (Editor, TTS, AccessibilityPanel)
   /config               → Shared Tailwind + TypeScript configurations
```

### Shared Components (@spiral/ui)
- **Editor**: Quill.js-based rich text editor with consistent toolbar
- **TTS**: Text-to-speech functionality with play/pause/stop controls
- **AccessibilityPanel**: Comprehensive accessibility settings including focus mode, voice commands, font sizing, and neurodivergent-friendly options
- **UI Primitives**: Button, Card, Switch, Slider, Label, Select components

### Shared Configuration (@spiral/config)
- **Tailwind Config**: Consistent color schemes, typography, and responsive breakpoints
- **TypeScript Config**: Shared compilation settings and path aliases
- **Theme System**: Purple/blue color palette with accessibility considerations

## Application Architectures

### Spiral Journal
**Purpose**: Daily journaling with memoir export capabilities
**Target Users**: Individuals focused on personal reflection, healing, and life documentation
**Key Features**:
- Daily journal entry creation and management
- Rich text editing with TTS support
- Memoir export functionality (chronological organization)
- Data import/export and backup management
- Local storage-based data persistence

**Technical Stack**:
- React 18 + TypeScript
- Wouter for client-side routing
- Vite development server (port 3000)
- Local storage for data persistence
- Shared UI components from @spiral/ui

### Author Companion  
**Purpose**: Professional manuscript development and content creation
**Target Users**: Authors, writers, and content creators working on manuscripts
**Key Features**:
- Manuscript import and management
- Side-by-side editing with AI suggestions
- Professional tool suite (character development, world building, timeline management)
- Content format conversion (podcast scripts, YouTube outlines)
- Professional export formats (PDF, EPUB, DOCX)

**Technical Stack**:
- React 18 + TypeScript
- Wouter for client-side routing  
- Vite development server (port 3001)
- Local storage for manuscript data
- Shared UI components from @spiral/ui
- AI integration for content suggestions

## Key Architectural Decisions

**Monorepo Structure**: Separate apps eliminate mode switching confusion while maximizing code reuse through shared packages. Each app has a focused purpose and user experience.

**Shared UI Components**: Common Editor, TTS, and AccessibilityPanel components ensure consistent accessibility and user experience across both applications.

**Local Storage Strategy**: Both applications use browser localStorage for data persistence, with comprehensive backup and restore functionality to maintain user control over their data.

**Accessibility-First Design**: All shared components follow neurodivergent-friendly design principles including calm colors, clear navigation, and comprehensive accessibility settings.

**No Backend Dependencies**: Both applications operate entirely client-side, reducing complexity and ensuring user privacy and data ownership.

## Recent Changes (January 2025)

- Transitioned from single Spiral Author app to monorepo architecture
- Created two distinct applications with focused user experiences  
- Extracted shared components into @spiral/ui package
- Implemented consistent accessibility features across both apps
- Fixed navigation issues with bottom-page button duplication
- Replaced problematic dropdown menus with popup modals
- Updated color schemes to use calm blue instead of red for active states