import React, { useRef, useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { lessons, getLessonsGroupedByCategory } from '../data/lessons';
import { getCompletionStates } from '../services/lessonCompletion';
import { t } from '../services/i18n';

const SCROLL_POSITION_KEY = '@monk_mode:lessons_scroll_position';

export default function Lessons() {
  const router = useRouter();
  const scrollViewRef = useRef<ScrollView>(null);
  const scrollPositionRef = useRef(0);
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set(['beginner']));
  const [completionStates, setCompletionStates] = useState<Record<string, boolean>>({});

  // Load completion states on focus (refreshes when returning from lesson detail)
  useFocusEffect(
    useCallback(() => {
      const loadCompletionStates = async () => {
        try {
          const allLessonIds = lessons.map(l => l.id);
          const states = await getCompletionStates(allLessonIds);
          setCompletionStates(states);
        } catch (error) {
          console.error('Error loading completion states:', error);
        }
      };
      loadCompletionStates();
    }, [])
  );

  // Restore scroll position when component mounts
  useEffect(() => {
    const restoreScrollPosition = async () => {
      try {
        const savedPosition = await AsyncStorage.getItem(SCROLL_POSITION_KEY);
        if (savedPosition && scrollViewRef.current) {
          const position = parseFloat(savedPosition);
          scrollPositionRef.current = position;
          // Use setTimeout to ensure ScrollView is fully rendered
          setTimeout(() => {
            scrollViewRef.current?.scrollTo({
              y: position,
              animated: false,
            });
          }, 100);
        }
      } catch (error) {
        console.error('Error restoring scroll position:', error);
      }
    };

    restoreScrollPosition();

    // Save scroll position when component unmounts (navigating away)
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
      AsyncStorage.setItem(SCROLL_POSITION_KEY, scrollPositionRef.current.toString()).catch(
        (error) => console.error('Error saving scroll position on unmount:', error)
      );
    };
  }, []);

  // Track scroll position and debounce saves to AsyncStorage
  const handleScroll = (event: any) => {
    const yOffset = event.nativeEvent.contentOffset.y;
    scrollPositionRef.current = yOffset;

    // Debounce AsyncStorage writes (save after 500ms of no scrolling)
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    saveTimeoutRef.current = setTimeout(() => {
      AsyncStorage.setItem(SCROLL_POSITION_KEY, yOffset.toString()).catch((error) =>
        console.error('Error saving scroll position:', error)
      );
    }, 500);
  };

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(category)) {
        newSet.delete(category);
      } else {
        newSet.add(category);
      }
      return newSet;
    });
  };

  const groupedLessons = getLessonsGroupedByCategory();
  const categoryKeys = ['beginner', 'intermediate', 'advanced'] as const;

  return (
    <SafeAreaView style={styles.wrapper} edges={['top']}>
      <ScrollView 
        ref={scrollViewRef}
        style={styles.container} 
        contentContainerStyle={styles.scrollContent}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        <Text style={styles.title}>{t('lessons.pageTitle')}</Text>

        {categoryKeys.map((key) => {
          const label = t(`lessons.categories.${key}`);
          return (
          <View key={key} style={styles.categorySection}>
            <Pressable
              style={styles.categoryHeader}
              onPress={() => toggleCategory(key)}
              accessibilityRole="header"
              accessibilityLabel={`${label} lessons section`}
              accessibilityHint={expandedCategories.has(key) ? 'Tap to collapse' : 'Tap to expand'}
            >
              <Text style={styles.categoryTitle}>{label}</Text>
              <Text style={styles.categoryIcon}>
                {expandedCategories.has(key) ? '▼' : '▶'}
              </Text>
            </Pressable>

            {expandedCategories.has(key) && groupedLessons[key].map((lesson) => (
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
          );
        })}
      </ScrollView>
      
      <View style={styles.bottomActions}>
        <Pressable 
          onPress={() => router.back()} 
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.backButtonPressed
          ]}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.backText}>{t('navigation.backToHome')}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  title: {
    color: '#1A1A1A',
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 24,
    letterSpacing: -0.5,
  },
  categorySection: {
    marginBottom: 16,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  categoryTitle: {
    color: '#1A1A1A',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  categoryIcon: {
    color: '#666666',
    fontSize: 16,
  },
  lessonCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12,
    marginLeft: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  lessonTitle: {
    color: '#1A1A1A',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  lessonSummary: {
    color: '#666666',
    fontSize: 14,
  },
  bottomActions: {
    paddingTop: 12,
    paddingBottom: 24,
    paddingHorizontal: 24,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    backgroundColor: '#FAFAFA',
    alignItems: 'center',
  },
  backButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 24,
    minWidth: 160,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  backButtonPressed: {
    backgroundColor: '#F0F0F0',
    opacity: 0.8,
  },
  backText: {
    color: '#1A1A1A',
    fontSize: 16,
    fontWeight: '600',
  },
});
