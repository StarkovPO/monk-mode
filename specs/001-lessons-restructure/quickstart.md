# Quickstart: Lessons Page Restructure

**Feature**: 001-lessons-restructure  
**For**: Developers implementing the lessons page restructure

## Overview

This guide provides step-by-step instructions for implementing the lessons page restructure with difficulty-based grouping, completion tracking, and achievements.

---

## Prerequisites

- React Native development environment set up
- Expo CLI installed
- Access to the monk-mode repository
- Branch `001-lessons-restructure` checked out

---

## Implementation Steps

### Phase 1: Update Data Model (30 min)

**File**: `apps/mobile/app/data/lessons.ts`

1. **Update LessonCategory type**:
```typescript
// Change from:
category: 'foundation' | 'stages' | 'obstacles' | 'reference';

// To:
category: 'beginner' | 'intermediate' | 'advanced';
```

2. **Add achievementId field**:
```typescript
export interface Lesson {
  id: string;
  titleKey: string;
  summaryKey: string;
  contentKey: string;
  category: 'beginner' | 'intermediate' | 'advanced';
  achievementId?: string;  // NEW
}
```

3. **Update lesson data**:
```typescript
export const lessons: Lesson[] = [
  // Beginner lessons
  {
    id: '1',
    titleKey: 'lessons.preparation.title',
    summaryKey: 'lessons.preparation.summary',
    contentKey: 'lessons.preparation.content',
    category: 'beginner',
    achievementId: 'lesson_preparation_complete',
  },
  // ... add all 12 lessons with correct categories
];
```

4. **Add helper function**:
```typescript
export const getLessonsGroupedByCategory = (): Record<string, Lesson[]> => {
  return {
    beginner: lessons.filter(l => l.category === 'beginner'),
    intermediate: lessons.filter(l => l.category === 'intermediate'),
    advanced: lessons.filter(l => l.category === 'advanced'),
  };
};
```

---

### Phase 2: Implement Completion Service (45 min)

**File**: `apps/mobile/app/services/lessonCompletion.ts` (NEW)

1. **Create completion service**:
```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

const COMPLETION_KEY = (lessonId: string) => `@monk_mode:lesson_completion:${lessonId}`;

export async function markLessonComplete(lessonId: string): Promise<void> {
  await AsyncStorage.setItem(COMPLETION_KEY(lessonId), 'true');
}

export async function isLessonComplete(lessonId: string): Promise<boolean> {
  const value = await AsyncStorage.getItem(COMPLETION_KEY(lessonId));
  return value === 'true';
}

export async function getCompletionStates(lessonIds: string[]): Promise<Record<string, boolean>> {
  const keys = lessonIds.map(id => COMPLETION_KEY(id));
  const results = await AsyncStorage.multiGet(keys);
  
  return results.reduce((acc, [key, value]) => {
    const lessonId = key.replace('@monk_mode:lesson_completion:', '');
    acc[lessonId] = value === 'true';
    return acc;
  }, {} as Record<string, boolean>);
}

export async function getCompletedLessonIds(): Promise<string[]> {
  const allKeys = await AsyncStorage.getAllKeys();
  const completionKeys = allKeys.filter(key => key.startsWith('@monk_mode:lesson_completion:'));
  return completionKeys.map(key => key.replace('@monk_mode:lesson_completion:', ''));
}
```

---

### Phase 3: Update Lessons List Page (1.5 hours)

**File**: `apps/mobile/app/lessons/index.tsx`

1. **Import dependencies**:
```typescript
import { getLessonsGroupedByCategory } from '../data/lessons';
import { getCompletionStates } from '../services/lessonCompletion';
```

2. **Add state for completion tracking**:
```typescript
const [completionStates, setCompletionStates] = useState<Record<string, boolean>>({});
const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set(['beginner']));
```

3. **Load completion states on mount**:
```typescript
useEffect(() => {
  const loadCompletionStates = async () => {
    const allLessonIds = lessons.map(l => l.id);
    const states = await getCompletionStates(allLessonIds);
    setCompletionStates(states);
  };
  loadCompletionStates();
}, []);
```

4. **Render grouped lessons with collapsible sections**:
```tsx
const groupedLessons = getLessonsGroupedByCategory();
const categories = ['beginner', 'intermediate', 'advanced'] as const;

return (
  <SafeAreaView style={styles.wrapper} edges={['top']}>
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <Text style={styles.title}>Meditation Lessons</Text>
      
      {categories.map(category => (
        <View key={category}>
          <Pressable 
            style={styles.categoryHeader}
            onPress={() => toggleCategory(category)}
          >
            <Text style={styles.categoryTitle}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </Text>
            <Text style={styles.categoryIcon}>
              {expandedCategories.has(category) ? '▼' : '▶'}
            </Text>
          </Pressable>
          
          {expandedCategories.has(category) && groupedLessons[category].map(lesson => (
            <Link key={lesson.id} href={`/lessons/${lesson.id}`} asChild>
              <Pressable style={styles.lessonCard}>
                <Text style={styles.lessonTitle}>
                  {completionStates[lesson.id] && '✓ '}
                  {t(lesson.titleKey)}
                </Text>
                <Text style={styles.lessonSummary}>{t(lesson.summaryKey)}</Text>
              </Pressable>
            </Link>
          ))}
        </View>
      ))}
    </ScrollView>
  </SafeAreaView>
);
```

---

### Phase 4: Update Lesson Detail Page (1 hour)

**File**: `apps/mobile/app/lessons/[id].tsx`

1. **Import completion service**:
```typescript
import { markLessonComplete, isLessonComplete } from '../services/lessonCompletion';
```

2. **Update completion handler**:
```typescript
const handleCompleteLesson = async () => {
  if (!id || saving) return;
  try {
    setSaving(true);
    
    // Mark lesson complete
    await markLessonComplete(String(id));
    setCompleted(true);
    
    // Trigger achievement check
    const unlocks = await checkAndUnlockAchievements({
      type: 'lesson_complete',
      metadata: { 
        lessonId: String(id),
        category: lesson.category 
      },
    });
    
    if (unlocks.length > 0) {
      setCelebration(unlocks[0]);
    }
  } catch (error) {
    console.error('Failed to record lesson completion:', error);
    setCompleted(false);
  } finally {
    setSaving(false);
  }
};
```

---

### Phase 5: Add Lesson Content to i18n Files (2 hours)

**Files**: `apps/mobile/app/locales/*.json`

1. **Extract content from markdown files**:
   - Read `Meditation Translations en.md`
   - Parse into 6 main sections
   - Map to lesson IDs

2. **Add to English locale** (`en.json`):
```json
{
  "lessons": {
    "preparation": {
      "title": "Preparation & Entering Practice",
      "summary": "The 4-step entry: slowing, scanning, investigating, letting go",
      "content": "## Step 1: Slowing and Posture\n\nClose the eyes, straighten the spine..."
    }
  }
}
```

3. **Repeat for all languages**: es.json, de.json, fr.json, ko.json, ru.json

---

### Phase 6: Integrate Achievements (1 hour)

**File**: `apps/mobile/app/services/achievements.ts`

1. **Add lesson achievement definitions**:
```typescript
const lessonAchievements = [
  {
    id: 'lesson_preparation_complete',
    titleKey: 'achievements.lesson.preparation.title',
    descriptionKey: 'achievements.lesson.preparation.description',
    condition: (event) => event.type === 'lesson_complete' && event.metadata.lessonId === '1',
  },
  // ... add for all lessons
  
  {
    id: 'beginner_master',
    titleKey: 'achievements.category.beginner.title',
    descriptionKey: 'achievements.category.beginner.description',
    condition: async (event) => {
      const completedIds = await getCompletedLessonIds();
      const beginnerIds = ['1', '2', '3'];
      return beginnerIds.every(id => completedIds.includes(id));
    },
  },
  
  {
    id: 'knowledge_seeker',
    titleKey: 'achievements.master.knowledgeSeeker.title',
    descriptionKey: 'achievements.master.knowledgeSeeker.description',
    condition: async (event) => {
      const completedIds = await getCompletedLessonIds();
      const allIds = lessons.map(l => l.id);
      return allIds.every(id => completedIds.includes(id));
    },
  },
];
```

2. **Add achievement translations to locale files**

---

### Phase 7: Update Preset Descriptions (30 min)

**File**: `apps/mobile/app/data/presets.ts`

Update description keys to reference lessons:

```typescript
// In en.json:
"presets": {
  "beginner": {
    "label": "Beginner",
    "description": "15-min • 3 exercises • Learn: Preparation, Posture, Breath Counting"
  }
}
```

---

## Testing Checklist

### Manual Tests

- [ ] **Category Grouping**: Verify 3 sections (Beginner, Intermediate, Advanced) are visible
- [ ] **Collapsible Sections**: Tap category headers to expand/collapse
- [ ] **Lesson Content**: Open each lesson, verify content displays correctly
- [ ] **Mark Complete**: Mark a lesson complete, verify checkmark appears
- [ ] **Persistence**: Close app, reopen, verify checkmark persists
- [ ] **Language Switch**: Mark complete in English, switch to Russian, verify checkmark persists
- [ ] **Individual Achievement**: Complete a lesson, verify achievement celebration
- [ ] **Category Achievement**: Complete all beginner lessons, verify "Beginner Master" achievement
- [ ] **Master Achievement**: Complete all lessons, verify "Knowledge Seeker" achievement
- [ ] **Accessibility**: Test with VoiceOver (iOS) or TalkBack (Android)

### Edge Cases

- [ ] Complete same lesson twice: Only one achievement awarded
- [ ] Switch languages mid-read: Content updates correctly
- [ ] No internet: App works normally
- [ ] Very long lesson: Scrolling is smooth

---

## Rollback Plan

If issues arise:

1. **Revert data model changes**: Restore old category values
2. **Disable completion tracking**: Comment out completion service calls
3. **Hide checkmarks**: Remove conditional rendering
4. **Disable achievements**: Comment out achievement integration

---

## Performance Optimization

### Batch Completion Checks
```typescript
// Instead of checking each lesson individually:
const states = await getCompletionStates(lessons.map(l => l.id));

// Use multiGet for better performance
```

### Memoize Lesson Items
```typescript
const LessonItem = React.memo(({ lesson, completed }) => (
  <Pressable style={styles.lessonCard}>
    <Text style={styles.lessonTitle}>
      {completed && '✓ '}{t(lesson.titleKey)}
    </Text>
  </Pressable>
));
```

---

## Troubleshooting

### Checkmarks Not Appearing
- Verify AsyncStorage key format matches `@monk_mode:lesson_completion:{lessonId}`
- Check completion state is loaded before rendering
- Ensure lesson ID is string, not number

### Achievements Not Unlocking
- Verify achievement conditions are correct
- Check `getCompletedLessonIds()` returns expected IDs
- Ensure achievement system is properly integrated

### Content Not Displaying
- Verify i18n keys exist in all locale files
- Check markdown rendering with `MarkdownText` component
- Ensure content is properly escaped in JSON

---

## Estimated Timeline

- **Phase 1**: Data Model - 30 min
- **Phase 2**: Completion Service - 45 min
- **Phase 3**: Lessons List Page - 1.5 hours
- **Phase 4**: Lesson Detail Page - 1 hour
- **Phase 5**: i18n Content - 2 hours
- **Phase 6**: Achievements - 1 hour
- **Phase 7**: Preset Updates - 30 min
- **Testing**: 1.5 hours

**Total**: ~8.5 hours

---

## Success Criteria

✅ All lessons organized into 3 difficulty categories  
✅ Collapsible category sections working  
✅ Completion tracking persists across sessions  
✅ Checkmarks display next to completed lessons  
✅ Achievements unlock on lesson completion  
✅ Category achievements unlock when all lessons in category complete  
✅ Master achievement unlocks when all lessons complete  
✅ Content displays correctly in all 6 languages  
✅ Preset descriptions reference relevant lessons  
✅ Accessibility labels work with screen readers  
✅ Performance is smooth (60fps scrolling, <2s completion updates)
