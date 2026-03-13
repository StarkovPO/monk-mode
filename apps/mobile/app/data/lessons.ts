export interface Lesson {
  id: string;
  titleKey: string;
  summaryKey: string;
  contentKey: string;
  category: 'beginner' | 'intermediate' | 'advanced';
}

export const lessons: Lesson[] = [
  // Beginner Category
  {
    id: '1',
    titleKey: 'lessons.anapanasati.title',
    summaryKey: 'lessons.anapanasati.summary',
    contentKey: 'lessons.anapanasati.content',
    category: 'beginner',
  },
  {
    id: '2',
    titleKey: 'lessons.posture.title',
    summaryKey: 'lessons.posture.summary',
    contentKey: 'lessons.posture.content',
    category: 'beginner',
  },
  {
    id: '3',
    titleKey: 'lessons.mudras.title',
    summaryKey: 'lessons.mudras.summary',
    contentKey: 'lessons.mudras.content',
    category: 'beginner',
  },
  {
    id: '4',
    titleKey: 'lessons.stage1.title',
    summaryKey: 'lessons.stage1.summary',
    contentKey: 'lessons.stage1.content',
    category: 'beginner',
  },

  // Intermediate Category
  {
    id: '5',
    titleKey: 'lessons.stage2.title',
    summaryKey: 'lessons.stage2.summary',
    contentKey: 'lessons.stage2.content',
    category: 'intermediate',
  },
  {
    id: '6',
    titleKey: 'lessons.stage3.title',
    summaryKey: 'lessons.stage3.summary',
    contentKey: 'lessons.stage3.content',
    category: 'intermediate',
  },
  {
    id: '7',
    titleKey: 'lessons.stage4.title',
    summaryKey: 'lessons.stage4.summary',
    contentKey: 'lessons.stage4.content',
    category: 'intermediate',
  },

  // Advanced Category
  {
    id: '8',
    titleKey: 'lessons.stage5.title',
    summaryKey: 'lessons.stage5.summary',
    contentKey: 'lessons.stage5.content',
    category: 'advanced',
  },
  {
    id: '9',
    titleKey: 'lessons.stage6.title',
    summaryKey: 'lessons.stage6.summary',
    contentKey: 'lessons.stage6.content',
    category: 'advanced',
  },
  {
    id: '10',
    titleKey: 'lessons.agitation.title',
    summaryKey: 'lessons.agitation.summary',
    contentKey: 'lessons.agitation.content',
    category: 'advanced',
  },
  {
    id: '11',
    titleKey: 'lessons.lethargy.title',
    summaryKey: 'lessons.lethargy.summary',
    contentKey: 'lessons.lethargy.content',
    category: 'advanced',
  },
];

export const getLessonById = (id: string): Lesson | undefined => {
  return lessons.find((lesson) => lesson.id === id);
};

export const getLessonsByCategory = (category: Lesson['category']): Lesson[] => {
  return lessons.filter((lesson) => lesson.category === category);
};

export const getLessonsGroupedByCategory = (): Record<Lesson['category'], Lesson[]> => {
  return {
    beginner: lessons.filter((lesson) => lesson.category === 'beginner'),
    intermediate: lessons.filter((lesson) => lesson.category === 'intermediate'),
    advanced: lessons.filter((lesson) => lesson.category === 'advanced'),
  };
};
