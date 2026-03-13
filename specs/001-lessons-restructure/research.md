# Research: Lessons Page Restructure

**Feature**: 001-lessons-restructure  
**Date**: February 20, 2026

## Overview

This document consolidates research findings for implementing the lessons page restructure with difficulty-based grouping, completion tracking, and achievements integration.

## Technical Decisions

### 1. Lesson Content Storage Strategy

**Decision**: Use i18n JSON keys for lesson content instead of reading markdown files at runtime

**Rationale**:
- Existing app already uses i18n pattern (`lessons.anapanasati.content` keys)
- Markdown files serve as source of truth for content updates
- Content is compiled into JSON at build time for optimal performance
- Supports all 6 languages through existing i18n infrastructure
- No runtime file I/O needed (better performance, simpler code)

**Alternatives Considered**:
- Read markdown files directly: Rejected due to complexity of runtime file reading in React Native
- Embed markdown as strings: Rejected due to poor maintainability and no i18n support
- External CMS: Rejected due to offline-first requirement

**Implementation**: Extract content from markdown files and add to locale JSON files under `lessons.[lessonId].content` keys

---

### 2. Category Grouping UI Pattern

**Decision**: Collapsible sections with category headers (Beginner/Intermediate/Advanced)

**Rationale**:
- Matches user's request for "3 topics such as beginners, intermediate, advanced"
- Reduces initial visual clutter (user can focus on their level)
- Familiar pattern in mobile apps (iOS Settings, Android preferences)
- Allows users to expand only relevant sections
- Maintains scroll position persistence (existing feature)

**Alternatives Considered**:
- Tabs: Rejected because requires switching views, loses context
- Flat list with headers: Rejected because no visual separation, overwhelming
- Separate pages per category: Rejected because adds navigation complexity

**Implementation**: Use React Native's SectionList component with collapsible sections

---

### 3. Completion Tracking Storage

**Decision**: AsyncStorage with key pattern `@monk_mode:lesson_completion:[lessonId]`

**Rationale**:
- Consistent with existing app patterns (`@monk_mode:lessons_scroll_position`)
- AsyncStorage is already used for streak data and scroll position
- Simple key-value storage sufficient for boolean completion state
- Persists across app restarts and updates
- No migration needed from existing storage

**Alternatives Considered**:
- SQLite: Rejected as overkill for simple boolean flags
- Realm: Rejected due to added dependency and complexity
- In-memory only: Rejected because doesn't persist

**Implementation**: 
```typescript
// Storage keys
const COMPLETION_KEY = (lessonId: string) => `@monk_mode:lesson_completion:${lessonId}`;

// Save completion
await AsyncStorage.setItem(COMPLETION_KEY(lessonId), 'true');

// Check completion
const completed = await AsyncStorage.getItem(COMPLETION_KEY(lessonId)) === 'true';
```

---

### 4. Achievement Integration Pattern

**Decision**: Extend existing achievement system with lesson-specific achievement types

**Rationale**:
- Achievement system already exists (`checkAndUnlockAchievements` function)
- Follows existing pattern: trigger event → check conditions → unlock achievement
- Already has celebration modal (`AchievementCelebration` component)
- Supports metadata for tracking which lesson was completed

**Alternatives Considered**:
- Separate lesson tracking system: Rejected due to duplication
- No achievements: Rejected because user explicitly requested this feature

**Implementation**:
```typescript
// Trigger achievement check on lesson completion
const unlocks = await checkAndUnlockAchievements({
  type: 'lesson_complete',
  metadata: { lessonId: String(id), category: lesson.category },
});
```

---

### 5. Lesson-Preset Connection Strategy

**Decision**: Update preset descriptions to mention relevant lessons by name

**Rationale**:
- Simple, non-invasive change to existing preset data
- Provides educational context without complex navigation
- User can manually navigate to lessons if interested
- Keeps preset selection flow simple and fast

**Alternatives Considered**:
- Deep links from presets to lessons: Rejected as adds complexity to preset flow
- Inline lesson content in presets: Rejected as too much information overload
- Separate "Learn More" section: Rejected as adds extra navigation layer

**Implementation**: Update `descriptionKey` values in presets.ts to reference lessons

---

### 6. Checkmark Visual Indicator

**Decision**: Unicode checkmark (✓) displayed inline with lesson title

**Rationale**:
- Simple, universally recognized symbol
- No additional icon library needed
- Accessible (screen readers announce "checkmark")
- Matches user's specific request for "black check mark"
- Minimal visual weight, doesn't clutter UI

**Alternatives Considered**:
- Icon library (Ionicons): Rejected as adds dependency
- Custom SVG: Rejected as overkill for simple checkmark
- Background color change: Rejected as less clear indicator

**Implementation**: Conditional rendering in lesson list item
```tsx
<Text style={styles.lessonTitle}>
  {completed && '✓ '}{t(lesson.titleKey)}
</Text>
```

---

## Content Migration Strategy

### Markdown to JSON Conversion

**Source Files**:
- `Meditation Translations en.md` (6 sections, 66 lines)
- `Meditation Translations es.md` (6 sections, 66 lines)
- `Meditation Translations de.md` (6 sections, 66 lines)
- `Meditation Translations fr.md` (6 sections, 66 lines)
- `Meditation Translations ko.md` (6 sections, 66 lines)
- Russian content in .docx (needs manual extraction)

**Mapping**:
1. **Essence of Practice** → `lessons.preparation.content` (Beginner)
2. **Preparation & Entry** → `lessons.entry.content` (Beginner)
3. **Correct Posture** → `lessons.posture.content` (Beginner)
4. **Basic Practice** → `lessons.breathCounting.content` (Beginner)
5. **Regular Sessions** → `lessons.sessions.content` (Intermediate)
6. **Working with Obstacles** → `lessons.obstacles.content` (Intermediate)
7. **Advanced Stages** → `lessons.advanced.content` (Advanced)

**Process**:
1. Extract markdown content from each file
2. Preserve markdown formatting (headers, lists, bold, italic)
3. Add to appropriate locale JSON under `lessons.[id].content`
4. Verify all 6 languages have matching structure
5. Test markdown rendering with existing `MarkdownText` component

---

## Performance Considerations

### Bundle Size Impact
- Lesson content: ~6KB per language × 6 languages = ~36KB
- Negligible compared to 5MB constraint
- Gzip compression will reduce further

### Rendering Performance
- SectionList with `initialNumToRender={10}` for fast initial render
- `windowSize={5}` to limit off-screen rendering
- Memoize lesson items to prevent unnecessary re-renders
- Scroll position persistence already implemented

### Storage Performance
- AsyncStorage reads/writes are async (non-blocking)
- Batch completion checks on mount to minimize I/O
- Cache completion state in component state after initial load

---

## Accessibility Considerations

### Screen Reader Support
- Category headers: `accessibilityRole="header"`
- Lesson items: `accessibilityRole="button"`
- Checkmark: Include in accessible label ("Completed: Lesson Title")
- Completion button: Clear label "Mark as Complete" / "Completed"

### Touch Targets
- Minimum 44×44pt for all interactive elements
- Adequate spacing between lesson items (12pt minimum)
- Hit slop on back button (already implemented)

---

## Risk Mitigation

### Content Accuracy
- **Risk**: Translation errors or missing content
- **Mitigation**: Compare each locale JSON to source markdown files, verify all sections present

### Completion Data Loss
- **Risk**: AsyncStorage cleared or corrupted
- **Mitigation**: Graceful fallback (treat as not completed), no app crash

### Achievement Duplication
- **Risk**: Same achievement awarded multiple times
- **Mitigation**: Existing achievement system already handles idempotency

### Language Switching
- **Risk**: Completion state lost when changing languages
- **Mitigation**: Use lesson ID (not title) as storage key, independent of language

---

## Dependencies

### Existing Systems
- ✅ AsyncStorage (already in use)
- ✅ Achievement system (already implemented)
- ✅ i18n system (already configured)
- ✅ MarkdownText component (already exists)
- ✅ Expo Router (already in use)

### New Dependencies
- None required

---

## Testing Strategy

### Manual Test Cases
1. **Category Grouping**: Verify 3 sections visible with correct lessons in each
2. **Completion Tracking**: Mark lesson complete, verify checkmark appears
3. **Persistence**: Mark complete, close app, reopen, verify checkmark persists
4. **Language Switch**: Mark complete in English, switch to Russian, verify checkmark persists
5. **Achievement**: Complete lesson, verify celebration modal appears
6. **Category Achievement**: Complete all beginner lessons, verify category achievement
7. **Content Accuracy**: Compare rendered content to source markdown for each language
8. **Accessibility**: Test with VoiceOver (iOS) and TalkBack (Android)

### Edge Cases
- Complete same lesson twice: Only one achievement
- Switch languages mid-read: Content updates correctly
- No internet: App works normally (offline-first)
- Very long lesson: Scrolling works smoothly

---

## Conclusion

All technical decisions align with existing app architecture and constitution principles. No new dependencies required. Implementation can proceed to Phase 1 (Design).
