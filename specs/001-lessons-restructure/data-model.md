# Data Model: Lessons Page Restructure

**Feature**: 001-lessons-restructure  
**Date**: February 20, 2026

## Overview

This document defines the data structures and relationships for the lessons page restructure feature.

---

## Core Entities

### 1. Lesson

Represents an educational article about meditation practice.

**Attributes**:
```typescript
interface Lesson {
  id: string;                    // Unique identifier (e.g., "1", "2", "3")
  titleKey: string;              // i18n key for lesson title (e.g., "lessons.preparation.title")
  summaryKey: string;            // i18n key for short description (e.g., "lessons.preparation.summary")
  contentKey: string;            // i18n key for full markdown content (e.g., "lessons.preparation.content")
  category: LessonCategory;      // Difficulty level grouping
  achievementId?: string;        // Optional: ID of achievement awarded on completion
}
```

**Validation Rules**:
- `id` must be unique across all lessons
- `titleKey`, `summaryKey`, `contentKey` must exist in all locale files
- `category` must be one of: 'beginner', 'intermediate', 'advanced'
- `achievementId` is optional (some lessons may not have individual achievements)

**Example**:
```typescript
{
  id: '1',
  titleKey: 'lessons.preparation.title',
  summaryKey: 'lessons.preparation.summary',
  contentKey: 'lessons.preparation.content',
  category: 'beginner',
  achievementId: 'lesson_preparation_complete'
}
```

---

### 2. LessonCategory

Represents a difficulty-based grouping of lessons.

**Type Definition**:
```typescript
type LessonCategory = 'beginner' | 'intermediate' | 'advanced';
```

**Display Mapping**:
```typescript
const categoryLabels: Record<LessonCategory, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced'
};
```

**Lesson Distribution**:
- **Beginner**: 3-4 lessons (fundamentals: preparation, posture, mudras, basic breathing)
- **Intermediate**: 3-4 lessons (practice stages: mindfulness, observing mind, clear comprehension)
- **Advanced**: 4-5 lessons (advanced techniques: equanimity, concentration, overcoming obstacles)

---

### 3. LessonCompletion

Represents a user's completion of a specific lesson.

**Storage Pattern**:
```typescript
// AsyncStorage key pattern
const COMPLETION_KEY = (lessonId: string) => `@monk_mode:lesson_completion:${lessonId}`;

// Storage value
type CompletionValue = 'true' | null;  // 'true' if completed, null if not

// Metadata (not stored, derived)
interface LessonCompletionMetadata {
  lessonId: string;
  completedAt: number;  // Unix timestamp (milliseconds)
  userId?: string;      // Implicit from device (not stored separately)
}
```

**Operations**:
```typescript
// Mark lesson as complete
async function markLessonComplete(lessonId: string): Promise<void> {
  await AsyncStorage.setItem(COMPLETION_KEY(lessonId), 'true');
}

// Check if lesson is complete
async function isLessonComplete(lessonId: string): Promise<boolean> {
  const value = await AsyncStorage.getItem(COMPLETION_KEY(lessonId));
  return value === 'true';
}

// Get all completed lesson IDs
async function getCompletedLessonIds(): Promise<string[]> {
  const allKeys = await AsyncStorage.getAllKeys();
  const completionKeys = allKeys.filter(key => key.startsWith('@monk_mode:lesson_completion:'));
  const completedIds = completionKeys.map(key => key.replace('@monk_mode:lesson_completion:', ''));
  return completedIds;
}
```

**Validation Rules**:
- Completion is idempotent (marking complete multiple times has no effect)
- Completion persists across app restarts
- Completion is independent of language selection
- No "uncomplete" operation (once marked, stays marked)

---

### 4. LessonAchievement

Represents an achievement earned for lesson completion.

**Types**:
```typescript
type LessonAchievementType = 'lesson' | 'category' | 'master';

interface LessonAchievement {
  id: string;                           // Unique achievement ID
  type: LessonAchievementType;          // Achievement type
  titleKey: string;                     // i18n key for achievement title
  descriptionKey: string;               // i18n key for achievement description
  iconName?: string;                    // Optional icon identifier
  
  // Conditional fields based on type
  lessonId?: string;                    // Required if type === 'lesson'
  category?: LessonCategory;            // Required if type === 'category'
}
```

**Achievement Definitions**:

**Individual Lesson Achievements** (type: 'lesson'):
```typescript
{
  id: 'lesson_preparation_complete',
  type: 'lesson',
  titleKey: 'achievements.lesson.preparation.title',
  descriptionKey: 'achievements.lesson.preparation.description',
  lessonId: '1'
}
```

**Category Completion Achievements** (type: 'category'):
```typescript
{
  id: 'beginner_master',
  type: 'category',
  titleKey: 'achievements.category.beginner.title',
  descriptionKey: 'achievements.category.beginner.description',
  category: 'beginner'
}
```

**Master Achievement** (type: 'master'):
```typescript
{
  id: 'knowledge_seeker',
  type: 'master',
  titleKey: 'achievements.master.knowledgeSeeker.title',
  descriptionKey: 'achievements.master.knowledgeSeeker.description'
}
```

**Unlock Conditions**:
- **Lesson achievement**: Triggered when specific lesson is marked complete
- **Category achievement**: Triggered when all lessons in a category are complete
- **Master achievement**: Triggered when all lessons across all categories are complete

---

### 5. MeditationPreset (Updated)

Represents a guided meditation session with lesson references.

**Updated Attributes**:
```typescript
interface Preset {
  id: string;
  labelKey: string;
  descriptionKey: string;         // UPDATED: Now includes lesson references
  exerciseIds: string[];
  totalDurationMin: number;
  relatedLessonIds?: string[];    // NEW: Optional array of related lesson IDs
}
```

**Example**:
```typescript
{
  id: 'beginner',
  labelKey: 'presets.beginner.label',
  descriptionKey: 'presets.beginner.description',  // "15-min • 3 exercises • Learn: Preparation, Posture, Breath Counting"
  exerciseIds: ['entering-meditation', 'breath-counting', 'clear-comprehension'],
  totalDurationMin: 15,
  relatedLessonIds: ['1', '2', '4']  // Preparation, Posture, Basic Practice
}
```

---

## Relationships

### Lesson → LessonCategory
- **Type**: Many-to-One
- **Cardinality**: Each lesson belongs to exactly one category
- **Implementation**: `category` field on Lesson entity

### Lesson → LessonCompletion
- **Type**: One-to-One (per device)
- **Cardinality**: Each lesson can have 0 or 1 completion record per device
- **Implementation**: AsyncStorage key-value pair

### Lesson → LessonAchievement
- **Type**: One-to-One (optional)
- **Cardinality**: Each lesson may have 0 or 1 associated achievement
- **Implementation**: `achievementId` field on Lesson entity

### LessonCategory → LessonAchievement
- **Type**: One-to-One
- **Cardinality**: Each category has exactly 1 completion achievement
- **Implementation**: `category` field on LessonAchievement entity

### MeditationPreset → Lesson
- **Type**: Many-to-Many
- **Cardinality**: Each preset can reference multiple lessons, each lesson can be referenced by multiple presets
- **Implementation**: `relatedLessonIds` array on Preset entity

---

## State Transitions

### Lesson Completion State Machine

```
┌─────────────┐
│             │
│ Not Started │ (initial state)
│             │
└──────┬──────┘
       │
       │ User taps "Mark as Complete"
       │
       ▼
┌─────────────┐
│             │
│  Completed  │ (terminal state)
│             │
└─────────────┘
```

**States**:
- **Not Started**: Lesson has never been marked complete (no AsyncStorage entry)
- **Completed**: Lesson has been marked complete (AsyncStorage entry exists with value 'true')

**Transitions**:
- **Mark Complete**: Not Started → Completed (triggered by user action)
- **No Uncomplete**: Completed state is permanent (no transition back to Not Started)

**Side Effects**:
- On transition to Completed:
  1. Save completion to AsyncStorage
  2. Trigger achievement check
  3. Update UI to show checkmark
  4. Show achievement celebration if unlocked

---

## Data Validation

### Lesson Data Integrity
```typescript
function validateLesson(lesson: Lesson): boolean {
  // ID must be non-empty string
  if (!lesson.id || typeof lesson.id !== 'string') return false;
  
  // Keys must be non-empty strings
  if (!lesson.titleKey || !lesson.summaryKey || !lesson.contentKey) return false;
  
  // Category must be valid
  if (!['beginner', 'intermediate', 'advanced'].includes(lesson.category)) return false;
  
  // Achievement ID is optional but must be string if present
  if (lesson.achievementId && typeof lesson.achievementId !== 'string') return false;
  
  return true;
}
```

### i18n Content Validation
```typescript
function validateLessonContent(lesson: Lesson, locale: string): boolean {
  const translations = require(`../locales/${locale}.json`);
  
  // All keys must exist in locale file
  const hasTitle = !!translations.lessons?.[lesson.id]?.title;
  const hasSummary = !!translations.lessons?.[lesson.id]?.summary;
  const hasContent = !!translations.lessons?.[lesson.id]?.content;
  
  return hasTitle && hasSummary && hasContent;
}
```

---

## Storage Schema

### AsyncStorage Keys

```typescript
// Lesson completion
'@monk_mode:lesson_completion:1'     // Lesson 1 completion
'@monk_mode:lesson_completion:2'     // Lesson 2 completion
// ... one key per lesson

// Existing keys (unchanged)
'@monk_mode:lessons_scroll_position' // Scroll position persistence
'@monk_mode:streak_data'             // Meditation streak data
'@monk_mode:achievements'            // Achievement unlock data
```

### i18n JSON Structure

```json
{
  "lessons": {
    "preparation": {
      "title": "Preparation & Entering Practice",
      "summary": "The 4-step entry: slowing, scanning, investigating, letting go",
      "content": "## Step 1: Slowing and Posture\n\nClose the eyes..."
    },
    "posture": {
      "title": "Correct Body Position",
      "summary": "Sitting positions, spine alignment",
      "content": "A stable physical posture provides..."
    }
  },
  "achievements": {
    "lesson": {
      "preparation": {
        "title": "First Steps",
        "description": "Completed the Preparation lesson"
      }
    },
    "category": {
      "beginner": {
        "title": "Beginner Master",
        "description": "Completed all beginner lessons"
      }
    },
    "master": {
      "knowledgeSeeker": {
        "title": "Knowledge Seeker",
        "description": "Completed all meditation lessons"
      }
    }
  }
}
```

---

## Migration Strategy

### From Current Structure

**Current**:
```typescript
interface Lesson {
  id: string;
  titleKey: string;
  summaryKey: string;
  contentKey: string;
  category: 'foundation' | 'stages' | 'obstacles' | 'reference';
}
```

**Migration Steps**:
1. **Update category values**: Map old categories to new difficulty levels
   - `foundation` → `beginner`
   - `stages` → `intermediate`
   - `obstacles` → `advanced`
   - `reference` → `advanced` (glossary)

2. **Add achievementId field**: Add optional field to existing lessons

3. **No data migration needed**: No user data exists for old structure (completion tracking is new feature)

4. **Update type definitions**: Change `LessonCategory` type from old values to new values

---

## Performance Considerations

### Completion Checks
- **Problem**: Checking completion for all lessons on page load could be slow
- **Solution**: Batch AsyncStorage reads using `multiGet()`
```typescript
async function getCompletionStates(lessonIds: string[]): Promise<Record<string, boolean>> {
  const keys = lessonIds.map(id => COMPLETION_KEY(id));
  const results = await AsyncStorage.multiGet(keys);
  
  return results.reduce((acc, [key, value]) => {
    const lessonId = key.replace('@monk_mode:lesson_completion:', '');
    acc[lessonId] = value === 'true';
    return acc;
  }, {} as Record<string, boolean>);
}
```

### Category Achievement Checks
- **Problem**: Need to check if all lessons in category are complete
- **Solution**: Cache completion states in component state, check on each completion
```typescript
async function isCategoryComplete(category: LessonCategory, lessons: Lesson[]): Promise<boolean> {
  const categoryLessons = lessons.filter(l => l.category === category);
  const completionStates = await getCompletionStates(categoryLessons.map(l => l.id));
  return categoryLessons.every(l => completionStates[l.id]);
}
```

---

## Conclusion

This data model supports all requirements from the feature specification:
- ✅ Lesson organization by difficulty category
- ✅ Completion tracking with persistence
- ✅ Achievement integration (individual, category, master)
- ✅ Preset-lesson relationships
- ✅ i18n support for all content
- ✅ Offline-first architecture
- ✅ Performance optimization through batching
