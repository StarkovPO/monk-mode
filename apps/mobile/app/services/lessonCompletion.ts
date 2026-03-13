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

export async function isCategoryComplete(lessonIds: string[]): Promise<boolean> {
  const states = await getCompletionStates(lessonIds);
  return lessonIds.every(id => states[id]);
}
