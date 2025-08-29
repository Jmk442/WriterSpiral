# Migration Strategy: Current App → Two-App Monorepo

## Current State
**Spiral Author**: Single app with memoir writing, AI features, accessibility, themes

## Target Architecture
- **Spiral Journal**: Healing/wellbeing journaling → memoir export
- **Author Companion**: Manuscript editing, side-by-side rewriting, pro tools

---

## Phase 1: TEST FIRST (Current)
**Goal:** Validate core chapter reordering before any migration

### Must Pass Before Migration:
1. ✅ Full book upload (all chapters appear)
2. ⬜ Drag & drop reordering 
3. ⬜ Save & reload persistence
4. ⬜ Export maintains order
5. ⬜ Content stays with chapters

### Status: 
- [ ] Ready for migration
- [x] Testing in progress

---

## Phase 2: PRESERVE & EXTRACT
**Once testing passes, extract proven components**

### Components to Migrate:
- **Editor** (Quill integration, Focus Mode)
- **Accessibility Panel** (themes, font controls)
- **TTS/Voice** (read-back system)
- **Chapter Management** (if reordering works)
- **AI Rewrite** (with usage tracking)

### Components to Leave Behind:
- Current routing structure
- PostgreSQL/Drizzle (moving to SQLite/Prisma)
- Session management (simplifying)

---

## Phase 3: SCAFFOLD NEW STRUCTURE

### Monorepo Setup:
```
/apps
  /spiral-journal     (healing focus)
  /author-companion   (manuscript focus)
/packages
  /ui                 (shared components)
  /config            (shared configs)
```

### Tech Stack Changes:
- **From:** PostgreSQL + Drizzle
- **To:** SQLite + Prisma (portable, local-first)

---

## Phase 4: FEATURE DISTRIBUTION

### Spiral Journal Gets:
- Daily entry system
- Mood/energy tracking
- Guided prompts
- Memoir export wizard
- Accessibility features

### Author Companion Gets:
- **Chapter reordering** (your original goal!)
- Full manuscript import
- Side-by-side editor
- Readability analyzer
- Podcast/YouTube scripts

---

## Decision Points

### If Chapter Reordering PASSES Testing:
→ Proceed with full migration
→ Use working code as reference
→ Build monorepo structure

### If Chapter Reordering FAILS Testing:
→ Fix in current app first
→ Document why it failed
→ Retry testing
→ Migration on hold until core works

---

## Timeline Estimate

1. **Testing Phase**: 1-2 days
2. **Component Extraction**: 2-3 days  
3. **Monorepo Scaffold**: 1 day
4. **Feature Migration**: 3-4 days
5. **Integration Testing**: 2 days

**Total**: ~10-12 days from test completion

---

## Risk Mitigation

- **Keep current app running** during entire migration
- **Test each migrated component** individually
- **Version control checkpoints** at each phase
- **Fallback plan**: Can always return to current app

---

## Success Criteria

Migration is complete when:
- [ ] Both new apps run independently
- [ ] Chapter reordering works in Author Companion
- [ ] All accessibility features work in both apps
- [ ] Data can export/import between apps
- [ ] Performance equal or better than current