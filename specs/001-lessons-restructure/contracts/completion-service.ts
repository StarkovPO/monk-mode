/**
 * Lesson Completion Service Contract
 * 
 * Defines the interface for tracking lesson completion state.
 * Uses AsyncStorage for persistence.
 */

export interface CompletionService {
  /**
   * Mark a lesson as complete
   * @param lessonId - ID of the lesson to mark complete
   * @returns Promise that resolves when completion is saved
   * @throws Error if storage write fails
   */
  markLessonComplete(lessonId: string): Promise<void>;

  /**
   * Check if a lesson is complete
   * @param lessonId - ID of the lesson to check
   * @returns Promise resolving to true if complete, false otherwise
   */
  isLessonComplete(lessonId: string): Promise<boolean>;

  /**
   * Get completion status for multiple lessons
   * @param lessonIds - Array of lesson IDs to check
   * @returns Promise resolving to object mapping lesson ID to completion status
   */
  getCompletionStates(lessonIds: string[]): Promise<Record<string, boolean>>;

  /**
   * Get all completed lesson IDs
   * @returns Promise resolving to array of completed lesson IDs
   */
  getCompletedLessonIds(): Promise<string[]>;

  /**
   * Check if all lessons in a category are complete
   * @param category - Category to check
   * @param lessonIds - Array of lesson IDs in the category
   * @returns Promise resolving to true if all complete, false otherwise
   */
  isCategoryComplete(category: string, lessonIds: string[]): Promise<boolean>;
}

/**
 * Storage key pattern:
 * '@monk_mode:lesson_completion:{lessonId}' -> 'true' | null
 * 
 * Example implementation:
 * 
 * import AsyncStorage from '@react-native-async-storage/async-storage';
 * 
 * const COMPLETION_KEY = (lessonId: string) => `@monk_mode:lesson_completion:${lessonId}`;
 * 
 * export const completionService: CompletionService = {
 *   async markLessonComplete(lessonId: string): Promise<void> {
 *     await AsyncStorage.setItem(COMPLETION_KEY(lessonId), 'true');
 *   },
 * 
 *   async isLessonComplete(lessonId: string): Promise<boolean> {
 *     const value = await AsyncStorage.getItem(COMPLETION_KEY(lessonId));
 *     return value === 'true';
 *   },
 * 
 *   async getCompletionStates(lessonIds: string[]): Promise<Record<string, boolean>> {
 *     const keys = lessonIds.map(id => COMPLETION_KEY(id));
 *     const results = await AsyncStorage.multiGet(keys);
 *     return results.reduce((acc, [key, value]) => {
 *       const lessonId = key.replace('@monk_mode:lesson_completion:', '');
 *       acc[lessonId] = value === 'true';
 *       return acc;
 *     }, {} as Record<string, boolean>);
 *   },
 * 
 *   async getCompletedLessonIds(): Promise<string[]> {
 *     const allKeys = await AsyncStorage.getAllKeys();
 *     const completionKeys = allKeys.filter(key => key.startsWith('@monk_mode:lesson_completion:'));
 *     return completionKeys.map(key => key.replace('@monk_mode:lesson_completion:', ''));
 *   },
 * 
 *   async isCategoryComplete(category: string, lessonIds: string[]): Promise<boolean> {
 *     const states = await this.getCompletionStates(lessonIds);
 *     return lessonIds.every(id => states[id]);
 *   },
 * };
 */
