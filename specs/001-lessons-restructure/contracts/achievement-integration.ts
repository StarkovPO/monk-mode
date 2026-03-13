/**
 * Achievement Integration Contract
 * 
 * Defines how lesson completion integrates with the existing achievement system.
 * Extends the existing checkAndUnlockAchievements function.
 */

export type LessonAchievementType = 'lesson' | 'category' | 'master';

export interface LessonAchievementEvent {
  type: 'lesson_complete';
  metadata: {
    lessonId: string;
    category: 'beginner' | 'intermediate' | 'advanced';
  };
}

export interface LessonAchievementDefinition {
  id: string;
  type: LessonAchievementType;
  titleKey: string;
  descriptionKey: string;
  iconName?: string;
  
  // Conditional fields
  lessonId?: string;        // Required if type === 'lesson'
  category?: string;        // Required if type === 'category'
  
  // Unlock condition
  condition: (event: LessonAchievementEvent, completedLessonIds: string[]) => boolean;
}

/**
 * Achievement Definitions
 * 
 * Individual Lesson Achievements:
 * - Awarded when a specific lesson is completed for the first time
 * 
 * Category Achievements:
 * - Beginner Master: Complete all beginner lessons
 * - Intermediate Scholar: Complete all intermediate lessons  
 * - Advanced Practitioner: Complete all advanced lessons
 * 
 * Master Achievement:
 * - Knowledge Seeker: Complete all lessons across all categories
 */

/**
 * Example achievement definitions:
 * 
 * const lessonAchievements: LessonAchievementDefinition[] = [
 *   // Individual lesson achievement
 *   {
 *     id: 'lesson_preparation_complete',
 *     type: 'lesson',
 *     titleKey: 'achievements.lesson.preparation.title',
 *     descriptionKey: 'achievements.lesson.preparation.description',
 *     lessonId: '1',
 *     condition: (event) => event.metadata.lessonId === '1',
 *   },
 * 
 *   // Category achievement
 *   {
 *     id: 'beginner_master',
 *     type: 'category',
 *     titleKey: 'achievements.category.beginner.title',
 *     descriptionKey: 'achievements.category.beginner.description',
 *     category: 'beginner',
 *     condition: (event, completedIds) => {
 *       const beginnerLessonIds = ['1', '2', '3'];
 *       return beginnerLessonIds.every(id => completedIds.includes(id));
 *     },
 *   },
 * 
 *   // Master achievement
 *   {
 *     id: 'knowledge_seeker',
 *     type: 'master',
 *     titleKey: 'achievements.master.knowledgeSeeker.title',
 *     descriptionKey: 'achievements.master.knowledgeSeeker.description',
 *     condition: (event, completedIds) => {
 *       const allLessonIds = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
 *       return allLessonIds.every(id => completedIds.includes(id));
 *     },
 *   },
 * ];
 */

/**
 * Integration with existing achievement system:
 * 
 * // In lesson detail page, when user marks lesson complete:
 * const handleCompleteLesson = async () => {
 *   if (!id || saving) return;
 *   try {
 *     setSaving(true);
 *     setCompleted(true);
 *     
 *     // Trigger achievement check (existing pattern)
 *     const unlocks = await checkAndUnlockAchievements({
 *       type: 'lesson_complete',
 *       metadata: { 
 *         lessonId: String(id),
 *         category: lesson.category 
 *       },
 *     });
 *     
 *     // Show celebration if achievement unlocked
 *     if (unlocks.length > 0) {
 *       setCelebration(unlocks[0]);
 *     }
 *   } catch (error) {
 *     console.error('Failed to record lesson completion:', error);
 *     setCompleted(false);
 *   } finally {
 *     setSaving(false);
 *   }
 * };
 */
