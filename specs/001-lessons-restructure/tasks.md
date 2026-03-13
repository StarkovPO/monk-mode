# Tasks: Lessons Page Restructure

**Feature**: 001-lessons-restructure  
**Branch**: `001-lessons-restructure`  
**Spec**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)

## Overview

This document provides an actionable task breakdown for implementing the lessons page restructure with difficulty-based grouping, completion tracking, and achievements integration.

**Total Estimated Time**: ~8.5 hours  
**MVP Scope**: User Story 1 (Browse Lessons by Difficulty Level)

---

## Implementation Strategy

### Independent User Stories

Each user story is designed to be independently implementable and testable:

- **User Story 1 (P1)**: Browse lessons by difficulty level - Core structural change
- **User Story 2 (P2)**: Track lesson completion - Adds completion tracking
- **User Story 3 (P3)**: Earn achievements - Adds gamification
- **User Story 4 (P1)**: Updated lesson content - Content accuracy
- **User Story 5 (P2)**: Exercise-lesson connection - Theory-practice link

### Incremental Delivery

1. **MVP**: Implement User Story 1 first (category grouping)
2. **Enhancement 1**: Add User Story 4 (content updates)
3. **Enhancement 2**: Add User Story 2 (completion tracking)
4. **Enhancement 3**: Add User Story 3 (achievements)
5. **Enhancement 4**: Add User Story 5 (preset references)

---

## Phase 1: Setup & Prerequisites

**Goal**: Prepare development environment and understand existing codebase

- [ ] T001 Review existing lessons page implementation in `apps/mobile/app/lessons/index.tsx`
- [ ] T002 Review existing lesson detail page in `apps/mobile/app/lessons/[id].tsx`
- [ ] T003 Review existing achievement system in `apps/mobile/app/services/achievements.ts`
- [ ] T004 Review existing i18n structure in `apps/mobile/app/locales/en.json`
- [ ] T005 Review markdown translation files in `apps/mobile/app/lessons/` directory

---

## Phase 2: Foundational Changes

**Goal**: Update core data structures that all user stories depend on

- [ ] T006 [P] Update Lesson interface to use new category type in `apps/mobile/app/data/lessons.ts`
- [ ] T007 [P] Add achievementId optional field to Lesson interface in `apps/mobile/app/data/lessons.ts`
- [ ] T008 Update lesson data array with new category values (beginner/intermediate/advanced) in `apps/mobile/app/data/lessons.ts`
- [ ] T009 [P] Add getLessonsGroupedByCategory helper function in `apps/mobile/app/data/lessons.ts`
- [ ] T010 [P] Create lessonCompletion service file at `apps/mobile/app/services/lessonCompletion.ts`

---

## Phase 3: User Story 1 - Browse Lessons by Difficulty Level (P1)

**Story Goal**: Users can see lessons organized by difficulty level (Beginner, Intermediate, Advanced) with clear visual separation

**Independent Test**: Navigate to lessons page and verify three distinct sections are visible with correct lessons in each category

### Implementation Tasks

- [ ] T011 [US1] Add state for expanded categories in `apps/mobile/app/lessons/index.tsx`
- [ ] T012 [US1] Import getLessonsGroupedByCategory function in `apps/mobile/app/lessons/index.tsx`
- [ ] T013 [US1] Create category header component with expand/collapse functionality in `apps/mobile/app/lessons/index.tsx`
- [ ] T014 [US1] Update render logic to display grouped lessons by category in `apps/mobile/app/lessons/index.tsx`
- [ ] T015 [US1] Add styles for category headers and sections in `apps/mobile/app/lessons/index.tsx`
- [ ] T016 [US1] Add accessibility labels for category headers (accessibilityRole="header")
- [ ] T017 [US1] Test category grouping: verify 3 sections visible with correct lessons
- [ ] T018 [US1] Test collapsible sections: tap headers to expand/collapse
- [ ] T019 [US1] Test accessibility: verify screen reader announces category headers correctly

---

## Phase 4: User Story 4 - Updated Lesson Content (P1)

**Story Goal**: Users can read accurate, comprehensive lesson content based on official translation documents in their preferred language

**Independent Test**: Open lessons in different languages and compare content to source markdown files to verify accuracy

### Content Extraction Tasks

- [ ] T020 [P] [US4] Extract content from `Meditation Translations en.md` and map to lesson structure
- [ ] T021 [P] [US4] Extract content from `Meditation Translations es.md` and map to lesson structure
- [ ] T022 [P] [US4] Extract content from `Meditation Translations de.md` and map to lesson structure
- [ ] T023 [P] [US4] Extract content from `Meditation Translations fr.md` and map to lesson structure
- [ ] T024 [P] [US4] Extract content from `Meditation Translations ko.md` and map to lesson structure
- [ ] T025 [US4] Extract Russian content from .docx file (manual extraction required)

### i18n Integration Tasks

- [ ] T026 [US4] Add lesson content keys to `apps/mobile/app/locales/en.json` under lessons section
- [ ] T027 [P] [US4] Add lesson content keys to `apps/mobile/app/locales/es.json` under lessons section
- [ ] T028 [P] [US4] Add lesson content keys to `apps/mobile/app/locales/de.json` under lessons section
- [ ] T029 [P] [US4] Add lesson content keys to `apps/mobile/app/locales/fr.json` under lessons section
- [ ] T030 [P] [US4] Add lesson content keys to `apps/mobile/app/locales/ko.json` under lessons section
- [ ] T031 [P] [US4] Add lesson content keys to `apps/mobile/app/locales/ru.json` under lessons section

### Verification Tasks

- [ ] T032 [US4] Test English content: compare rendered content to source markdown
- [ ] T033 [US4] Test Spanish content: verify translation accuracy and formatting
- [ ] T034 [US4] Test German content: verify translation accuracy and formatting
- [ ] T035 [US4] Test French content: verify translation accuracy and formatting
- [ ] T036 [US4] Test Korean content: verify translation accuracy and formatting
- [ ] T037 [US4] Test Russian content: verify translation accuracy and formatting
- [ ] T038 [US4] Test markdown rendering: verify headers, lists, bold, italic display correctly

---

## Phase 5: User Story 2 - Track Lesson Completion (P2)

**Story Goal**: Users can mark lessons as complete and see checkmarks next to completed lessons to track their learning progress

**Independent Test**: Mark a lesson complete, return to list, verify checkmark appears and persists across app restarts

### Service Implementation

- [ ] T039 [US2] Implement markLessonComplete function in `apps/mobile/app/services/lessonCompletion.ts`
- [ ] T040 [P] [US2] Implement isLessonComplete function in `apps/mobile/app/services/lessonCompletion.ts`
- [ ] T041 [P] [US2] Implement getCompletionStates batch function in `apps/mobile/app/services/lessonCompletion.ts`
- [ ] T042 [P] [US2] Implement getCompletedLessonIds function in `apps/mobile/app/services/lessonCompletion.ts`

### UI Integration - List Page

- [ ] T043 [US2] Add completionStates state variable in `apps/mobile/app/lessons/index.tsx`
- [ ] T044 [US2] Add useEffect to load completion states on mount in `apps/mobile/app/lessons/index.tsx`
- [ ] T045 [US2] Update lesson item rendering to show checkmark (✓) if completed in `apps/mobile/app/lessons/index.tsx`
- [ ] T046 [US2] Add accessibility label for completed lessons ("Completed: [lesson title]")

### UI Integration - Detail Page

- [ ] T047 [US2] Import lessonCompletion service in `apps/mobile/app/lessons/[id].tsx`
- [ ] T048 [US2] Add completed state variable in `apps/mobile/app/lessons/[id].tsx`
- [ ] T049 [US2] Add useEffect to check completion status on mount in `apps/mobile/app/lessons/[id].tsx`
- [ ] T050 [US2] Update handleCompleteLesson to call markLessonComplete in `apps/mobile/app/lessons/[id].tsx`
- [ ] T051 [US2] Update button text based on completion state in `apps/mobile/app/lessons/[id].tsx`

### Testing Tasks

- [ ] T052 [US2] Test mark complete: verify lesson marked and checkmark appears
- [ ] T053 [US2] Test persistence: close app, reopen, verify checkmark persists
- [ ] T054 [US2] Test language switch: mark complete in English, switch to Russian, verify checkmark persists
- [ ] T055 [US2] Test duplicate completion: mark same lesson twice, verify no errors

---

## Phase 6: User Story 3 - Earn Achievements (P3)

**Story Goal**: Users earn achievements when completing lessons to feel rewarded and motivated

**Independent Test**: Complete a lesson, verify achievement celebration appears, check achievements page for earned achievement

### Achievement Definitions

- [ ] T056 [US3] Define individual lesson achievements in `apps/mobile/app/services/achievements.ts`
- [ ] T057 [US3] Define category completion achievements (Beginner Master, etc.) in `apps/mobile/app/services/achievements.ts`
- [ ] T058 [US3] Define master achievement (Knowledge Seeker) in `apps/mobile/app/services/achievements.ts`
- [ ] T059 [US3] Implement achievement unlock conditions for lesson completion
- [ ] T060 [US3] Implement achievement unlock conditions for category completion
- [ ] T061 [US3] Implement achievement unlock conditions for master completion

### i18n for Achievements

- [ ] T062 [P] [US3] Add achievement title/description keys to `apps/mobile/app/locales/en.json`
- [ ] T063 [P] [US3] Add achievement title/description keys to `apps/mobile/app/locales/ru.json`
- [ ] T064 [P] [US3] Add achievement title/description keys to `apps/mobile/app/locales/es.json`
- [ ] T065 [P] [US3] Add achievement title/description keys to `apps/mobile/app/locales/de.json`
- [ ] T066 [P] [US3] Add achievement title/description keys to `apps/mobile/app/locales/fr.json`
- [ ] T067 [P] [US3] Add achievement title/description keys to `apps/mobile/app/locales/ko.json`

### Integration

- [ ] T068 [US3] Update handleCompleteLesson to trigger achievement check in `apps/mobile/app/lessons/[id].tsx`
- [ ] T069 [US3] Add achievement celebration modal display logic in `apps/mobile/app/lessons/[id].tsx`
- [ ] T070 [US3] Update achievement types to include lesson achievements in `apps/mobile/app/types/achievements.ts`

### Testing Tasks

- [ ] T071 [US3] Test individual achievement: complete a lesson, verify achievement unlocks
- [ ] T072 [US3] Test category achievement: complete all beginner lessons, verify "Beginner Master" unlocks
- [ ] T073 [US3] Test master achievement: complete all lessons, verify "Knowledge Seeker" unlocks
- [ ] T074 [US3] Test celebration modal: verify modal displays with correct achievement details
- [ ] T075 [US3] Test idempotency: complete same lesson twice, verify only one achievement awarded

---

## Phase 7: User Story 5 - Exercise-Lesson Connection (P2)

**Story Goal**: Meditation preset descriptions reference relevant lessons so users understand the theoretical foundation

**Independent Test**: View preset descriptions and verify they mention related lessons

### Implementation Tasks

- [ ] T076 [P] [US5] Update beginner preset description to reference lessons in `apps/mobile/app/locales/en.json`
- [ ] T077 [P] [US5] Update intermediate preset description to reference lessons in `apps/mobile/app/locales/en.json`
- [ ] T078 [P] [US5] Update advanced preset description to reference lessons in `apps/mobile/app/locales/en.json`
- [ ] T079 [P] [US5] Update beginner preset description in `apps/mobile/app/locales/ru.json`
- [ ] T080 [P] [US5] Update intermediate preset description in `apps/mobile/app/locales/ru.json`
- [ ] T081 [P] [US5] Update advanced preset description in `apps/mobile/app/locales/ru.json`
- [ ] T082 [P] [US5] Update preset descriptions for Spanish locale in `apps/mobile/app/locales/es.json`
- [ ] T083 [P] [US5] Update preset descriptions for German locale in `apps/mobile/app/locales/de.json`
- [ ] T084 [P] [US5] Update preset descriptions for French locale in `apps/mobile/app/locales/fr.json`
- [ ] T085 [P] [US5] Update preset descriptions for Korean locale in `apps/mobile/app/locales/ko.json`

### Testing Tasks

- [ ] T086 [US5] Test beginner preset: verify description mentions Preparation, Posture, Breath Counting
- [ ] T087 [US5] Test intermediate preset: verify description mentions Mindfulness, Observing Mind
- [ ] T088 [US5] Test advanced preset: verify description mentions Equanimity, Concentration

---

## Phase 8: Polish & Cross-Cutting Concerns

**Goal**: Final refinements, performance optimization, and comprehensive testing

### Performance Optimization

- [ ] T089 [P] Optimize lesson list rendering with React.memo for lesson items
- [ ] T090 [P] Implement batch AsyncStorage reads using multiGet in completion service
- [ ] T091 [P] Add scroll position persistence for category sections
- [ ] T092 Test scrolling performance: verify smooth 60fps scrolling with all lessons

### Accessibility

- [ ] T093 Test VoiceOver (iOS): verify all interactive elements are accessible
- [ ] T094 Test TalkBack (Android): verify all interactive elements are accessible
- [ ] T095 Verify minimum touch target size (44x44pt) for all buttons
- [ ] T096 Test keyboard navigation if applicable

### Edge Cases

- [ ] T097 Test offline mode: verify app works without internet connection
- [ ] T098 Test very long lesson content: verify scrolling works smoothly
- [ ] T099 Test rapid language switching: verify no crashes or data loss
- [ ] T100 Test app backgrounding: verify completion state persists

### Final Verification

- [ ] T101 Verify all acceptance criteria from spec.md are met
- [ ] T102 Run through all user scenarios from spec.md
- [ ] T103 Verify constitution compliance (offline-first, privacy, accessibility)
- [ ] T104 Code review: verify code quality and consistency with existing patterns

---

## Dependencies & Execution Order

### Critical Path (Must Complete in Order)

1. **Phase 1 → Phase 2**: Setup must complete before foundational changes
2. **Phase 2 → Phase 3**: Data model must be updated before UI changes
3. **Phase 2 → Phase 5**: Completion service must exist before UI integration

### Independent Phases (Can Execute in Parallel)

- **Phase 3 (US1)** and **Phase 4 (US4)** are independent
- **Phase 5 (US2)** and **Phase 7 (US5)** are independent
- **Phase 6 (US3)** depends on Phase 5 (needs completion tracking)

### User Story Completion Order

```
Phase 1 (Setup)
    ↓
Phase 2 (Foundational)
    ↓
    ├─→ Phase 3 (US1: Category Grouping) ──┐
    │                                       │
    ├─→ Phase 4 (US4: Content Updates) ────┤
    │                                       ↓
    └─→ Phase 5 (US2: Completion) ─────→ Phase 6 (US3: Achievements)
         ↓
    Phase 7 (US5: Preset References)
         ↓
    Phase 8 (Polish)
```

---

## Parallel Execution Opportunities

### Phase 2 (Foundational)
- T006, T007, T009, T010 can run in parallel (different concerns)

### Phase 4 (Content Extraction)
- T020-T025 can run in parallel (different language files)
- T027-T031 can run in parallel (different locale files)

### Phase 5 (Completion Service)
- T039-T042 can run in parallel (independent functions)

### Phase 6 (Achievement i18n)
- T062-T067 can run in parallel (different locale files)

### Phase 7 (Preset Updates)
- T076-T085 can run in parallel (different locale files)

### Phase 8 (Optimization)
- T089-T090 can run in parallel (different optimizations)

---

## Task Summary

**Total Tasks**: 104
- Setup: 5 tasks
- Foundational: 5 tasks
- User Story 1 (P1): 9 tasks
- User Story 4 (P1): 19 tasks
- User Story 2 (P2): 17 tasks
- User Story 3 (P3): 20 tasks
- User Story 5 (P2): 13 tasks
- Polish: 16 tasks

**Parallelizable Tasks**: 42 tasks marked with [P]

**Estimated Timeline**:
- MVP (US1 + US4): ~3.5 hours
- Full Feature: ~8.5 hours
- With parallel execution: ~6 hours

---

## MVP Recommendation

**Minimum Viable Product**: Implement Phase 1-4 only

This delivers:
- ✅ Lessons organized by difficulty level (US1)
- ✅ Updated accurate content from translation documents (US4)
- ✅ Clear visual separation between categories
- ✅ All 6 language translations

**Defer to later iterations**:
- Completion tracking (US2)
- Achievements (US3)
- Preset references (US5)

This allows early user feedback on the core structural change before adding gamification features.

---

## Success Criteria Checklist

From spec.md Success Criteria:

- [ ] SC-001: Users can identify difficulty level within 5 seconds
- [ ] SC-002: Completion status persists across 100% of app restarts
- [ ] SC-003: Mark complete and see checkmark within 2 seconds
- [ ] SC-004: Achievement celebration appears within 1 second
- [ ] SC-005: All lesson content accurately represented with formatting
- [ ] SC-006: Navigate from preset to lesson in under 3 taps
- [ ] SC-007: 90% of users complete at least one lesson per level
- [ ] SC-008: Content loads correctly in all 6 languages
