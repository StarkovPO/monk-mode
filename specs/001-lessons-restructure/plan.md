# Implementation Plan: Lessons Page Restructure

**Branch**: `001-lessons-restructure` | **Date**: February 20, 2026 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-lessons-restructure/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Restructure the lessons page to organize content by difficulty level (Beginner, Intermediate, Advanced), update lesson content from official translation documents, implement completion tracking with visual checkmarks, integrate achievements system, and ensure meditation presets reference relevant lessons. This enhances the learning experience by providing clear progression paths and motivating users through gamification.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript/JavaScript (React Native with Expo SDK 51+)  
**Primary Dependencies**: React Native, Expo Router (file-based routing), AsyncStorage (local persistence), existing achievement system  
**Storage**: AsyncStorage for lesson completion tracking, existing achievement storage system  
**Testing**: Manual testing against acceptance criteria, existing test infrastructure  
**Target Platform**: iOS 15+ and Android (React Native cross-platform)
**Project Type**: Mobile (React Native Expo app)  
**Performance Goals**: <100ms UI response for lesson list rendering, <2s for completion state updates, smooth 60fps scrolling  
**Constraints**: Offline-capable (all content bundled), <5MB additional bundle size for lesson content, accessible (VoiceOver/TalkBack support)  
**Scale/Scope**: ~12 lessons across 3 categories, 6 language translations, 3 meditation presets to update

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### I. Mobile-First, Offline-Ready ✅
- All lesson content bundled in app (no backend required)
- Completion state persisted in AsyncStorage (on-device)
- Works completely offline
- Minimal taps: tap category → tap lesson → read → mark complete

### II. Accessibility & Simplicity ✅
- Existing app already uses readable typography and proper contrast
- Will ensure proper accessibility labels for checkmarks and category headers
- Touch targets meet minimum 44x44pt requirement
- Navigation remains predictable (back button, clear hierarchy)

### III. Test-First MVP Scope ✅
- Acceptance criteria defined in spec before implementation
- Will verify: category grouping, completion tracking, achievement integration, content accuracy
- MVP scope fixed: 3 categories, 12 lessons, completion tracking, achievements
- No custom lesson creation or user-generated content

### IV. Performance & Reliability ✅
- Smooth UI: FlatList/ScrollView with proper optimization
- State consistency: AsyncStorage writes are atomic
- Resilient to backgrounding: completion state persists across app lifecycle
- Timer accuracy not applicable (reading content, not timed sessions)

### V. Privacy by Default ✅
- No PII collection (lesson completion is anonymous local data)
- Data stays on device in AsyncStorage
- Clear data reset available via app settings
- No analytics or tracking for lesson reading

**Result**: All constitution principles satisfied. No violations to justify.

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
apps/mobile/app/
├── data/
│   ├── lessons.ts              # Lesson data model (UPDATE: add category field)
│   └── presets.ts              # Meditation presets (UPDATE: add lesson references)
├── lessons/
│   ├── index.tsx               # Lessons list page (MAJOR UPDATE: category grouping)
│   ├── [id].tsx                # Lesson detail page (UPDATE: completion tracking)
│   ├── Meditation Translations en.md   # English content (EXISTING)
│   ├── Meditation Translations es.md   # Spanish content (EXISTING)
│   ├── Meditation Translations de.md   # German content (EXISTING)
│   ├── Meditation Translations fr.md   # French content (EXISTING)
│   └── Meditation Translations ko.md   # Korean content (EXISTING)
├── locales/
│   ├── en.json                 # English translations (UPDATE: lesson content keys)
│   ├── ru.json                 # Russian translations (UPDATE: lesson content keys)
│   ├── es.json                 # Spanish translations (UPDATE: lesson content keys)
│   ├── de.json                 # German translations (UPDATE: lesson content keys)
│   ├── fr.json                 # French translations (UPDATE: lesson content keys)
│   └── ko.json                 # Korean translations (UPDATE: lesson content keys)
├── services/
│   ├── achievements.ts         # Achievement system (UPDATE: add lesson achievements)
│   └── i18n.ts                 # Internationalization (EXISTING)
├── components/
│   ├── AchievementCelebration.tsx  # Achievement modal (EXISTING)
│   └── MarkdownText.tsx        # Markdown renderer (EXISTING)
└── types/
    └── achievements.ts         # Achievement types (UPDATE: add lesson achievement types)
```

**Structure Decision**: React Native mobile app using Expo file-based routing. Lesson content stored as markdown files and i18n JSON keys. Data models in `/data`, UI components in `/lessons` and `/components`, services for cross-cutting concerns. This follows the existing app architecture.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
