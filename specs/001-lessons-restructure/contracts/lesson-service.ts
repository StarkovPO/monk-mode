/**
 * Lesson Service Contract
 * 
 * Defines the interface for lesson data access and completion tracking.
 * This is a TypeScript interface contract, not a REST API.
 */

export type LessonCategory = 'beginner' | 'intermediate' | 'advanced';

export interface Lesson {
  id: string;
  titleKey: string;
  summaryKey: string;
  contentKey: string;
  category: LessonCategory;
  achievementId?: string;
}

export interface LessonService {
  /**
   * Get all lessons
   * @returns Array of all lessons
   */
  getAllLessons(): Lesson[];

  /**
   * Get a lesson by ID
   * @param id - Lesson ID
   * @returns Lesson if found, undefined otherwise
   */
  getLessonById(id: string): Lesson | undefined;

  /**
   * Get lessons filtered by category
   * @param category - Category to filter by
   * @returns Array of lessons in the specified category
   */
  getLessonsByCategory(category: LessonCategory): Lesson[];

  /**
   * Get lessons grouped by category
   * @returns Object mapping category to array of lessons
   */
  getLessonsGroupedByCategory(): Record<LessonCategory, Lesson[]>;
}

/**
 * Example implementation:
 * 
 * export const lessonService: LessonService = {
 *   getAllLessons: () => lessons,
 *   getLessonById: (id) => lessons.find(l => l.id === id),
 *   getLessonsByCategory: (category) => lessons.filter(l => l.category === category),
 *   getLessonsGroupedByCategory: () => ({
 *     beginner: lessons.filter(l => l.category === 'beginner'),
 *     intermediate: lessons.filter(l => l.category === 'intermediate'),
 *     advanced: lessons.filter(l => l.category === 'advanced'),
 *   }),
 * };
 */
