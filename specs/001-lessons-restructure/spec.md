# Feature Specification: Lessons Page Restructure with Difficulty Levels

**Feature Branch**: `001-lessons-restructure`  
**Created**: February 20, 2026  
**Status**: Draft  
**Input**: User description: "Restructure lessons page with difficulty-based grouping (beginner/intermediate/advanced), update content from translation documents, add completion checkmarks, integrate achievements, and ensure meditation exercises reference lessons"

## User Scenarios & Testing *(mandatory)*

<!--
  IMPORTANT: User stories should be PRIORITIZED as user journeys ordered by importance.
  Each user story/journey must be INDEPENDENTLY TESTABLE - meaning if you implement just ONE of them,
  you should still have a viable MVP (Minimum Viable Product) that delivers value.
  
  Assign priorities (P1, P2, P3, etc.) to each story, where P1 is the most critical.
  Think of each story as a standalone slice of functionality that can be:
  - Developed independently
  - Tested independently
  - Deployed independently
  - Demonstrated to users independently
-->

### User Story 1 - Browse Lessons by Difficulty Level (Priority: P1)

As a meditation practitioner, I want to see lessons organized by difficulty level (Beginner, Intermediate, Advanced) so I can easily find content appropriate for my skill level and progress systematically through the material.

**Why this priority**: This is the core structural change that enables all other features. Without proper organization, users cannot navigate the content effectively.

**Independent Test**: Can be fully tested by navigating to the lessons page and verifying that lessons are grouped into three sections (Beginner, Intermediate, Advanced) with clear visual separation and appropriate lessons in each group.

**Acceptance Scenarios**:

1. **Given** I am on the lessons page, **When** I view the page, **Then** I see three distinct sections labeled "Beginner", "Intermediate", and "Advanced"
2. **Given** I am viewing the lessons page, **When** I click at the Beginner section, **Then** I see lessons about fundamentals (preparation, posture, basic breath techniques)
3. **Given** I am viewing the lessons page, **When** I click at the Intermediate section, **Then** I see lessons about practice stages (establishing mindfulness, observing mind)
4. **Given** I am viewing the lessons page, **When** I click at the Advanced section, **Then** I see lessons about advanced techniques (equanimity, concentration, overcoming obstacles)

---

### User Story 2 - Track Lesson Completion (Priority: P2)

As a user, I want to mark lessons as complete and see a visual indicator (checkmark) next to completed lessons so I can track my learning progress and know which lessons I've already read.

**Why this priority**: Progress tracking is essential for user engagement and motivation. It helps users feel accomplished and know where they left off.

**Independent Test**: Can be tested by opening any lesson, marking it as complete, returning to the lessons list, and verifying a checkmark appears next to that lesson's title.

**Acceptance Scenarios**:

1. **Given** I am reading a lesson, **When** I click "Mark as Complete", **Then** the lesson is marked as completed in storage
2. **Given** I have completed a lesson, **When** I return to the lessons list, **Then** I see a black checkmark (✓) next to the lesson title
3. **Given** I view the lessons list, **When** I see a lesson with a checkmark, **Then** I know I have already read that lesson
4. **Given** I have not completed a lesson, **When** I view the lessons list, **Then** that lesson has no checkmark

---

### User Story 3 - Earn Achievements for Reading Lessons (Priority: P3)

As a user, I want to earn achievements when I complete lessons so I feel rewarded for my learning efforts and motivated to continue.

**Why this priority**: Gamification increases engagement but is not critical for core functionality. Users can still learn without achievements.

**Independent Test**: Can be tested by completing a lesson and verifying an achievement celebration appears, then checking the achievements/activity page to see the earned achievement.

**Acceptance Scenarios**:

1. **Given** I complete a lesson for the first time, **When** the lesson is marked complete, **Then** I receive an achievement for that specific lesson
2. **Given** I complete all lessons in a difficulty level, **When** the last lesson is marked complete, **Then** I receive a category completion achievement (e.g., "Beginner Master")
3. **Given** I complete all lessons across all levels, **When** the final lesson is marked complete, **Then** I receive a "Knowledge Seeker" master achievement
4. **Given** I earn an achievement, **When** it unlocks, **Then** I see a celebration modal with the achievement details

---

### User Story 4 - Updated Lesson Content from Translation Documents (Priority: P1)

As a user, I want to read accurate, comprehensive lesson content based on the official meditation guide translations so I receive proper instruction in my preferred language.

**Why this priority**: Content accuracy is critical for a meditation app. Incorrect or incomplete content undermines the app's educational purpose.

**Independent Test**: Can be tested by reading lessons in different languages and comparing content to source translation documents to verify accuracy and completeness.

**Acceptance Scenarios**:

1. **Given** I open a lesson in English, **When** I read the content, **Then** it matches the English translation document structure and information
2. **Given** I switch to Russian language, **When** I open the same lesson, **Then** the content is properly translated and maintains the same structure
3. **Given** I read lesson content, **When** I compare it to the source document, **Then** all six main sections are present (Preparation, Posture, Basic Practice, Regular Sessions, Obstacles, Advanced Stages)
4. **Given** I view any lesson, **When** I read it, **Then** the content includes proper markdown formatting with headers, lists, and emphasis

---

### User Story 5 - Meditation Exercises Reference Lessons (Priority: P2)

As a user practicing meditation, I want exercise descriptions to reference relevant lessons so I understand the theoretical foundation behind each technique and can deepen my practice.

**Why this priority**: Connecting theory to practice enhances learning but users can still meditate without explicit lesson references.

**Independent Test**: Can be tested by reviewing meditation preset descriptions and verifying they mention related lessons (e.g., "Learn more in the Posture lesson").

**Acceptance Scenarios**:

1. **Given** I view the Beginner preset, **When** I read the description, **Then** it references foundational lessons (Preparation, Posture, Basic Breath Counting)
2. **Given** I view the Intermediate preset, **When** I read the description, **Then** it references intermediate lessons (Establishing Mindfulness, Observing Mind)
3. **Given** I view the Advanced preset, **When** I read the description, **Then** it references advanced lessons (Equanimity, Concentration)
4. **Given** I read an exercise description, **When** I see a lesson reference, **Then** I can navigate to that lesson for more information

### Edge Cases

- What happens when a user switches languages after marking lessons as complete? Completion status should persist across language changes
- What happens if a user completes the same lesson multiple times? Only award achievement once, but allow re-reading
- How does the system handle missing translations for a specific language? Fall back to English content
- What happens if achievement storage fails? Lesson completion still saves, achievement can be retroactively awarded
- What happens when viewing lessons with no internet connection? Content should be available offline if previously loaded
- How does the system handle very long lesson content? Implement proper scrolling with scroll position persistence
- What happens if a user has old completion data from previous lesson structure? Migrate or reset completion data gracefully

## Requirements *(mandatory)*

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right functional requirements.
-->

### Functional Requirements

**Content Organization**
- **FR-001**: System MUST organize lessons into three difficulty categories: Beginner, Intermediate, and Advanced
- **FR-002**: System MUST display lessons grouped by category with clear visual separation between groups
- **FR-003**: Beginner category MUST include: Preparation & Entry, Correct Posture, and Hand Mudras lessons
- **FR-004**: Intermediate category MUST include: Establishing Clear Comprehension, Establishing Mindfulness, and Observing the Mind lessons
- **FR-005**: Advanced category MUST include: Establishing Equanimity, Establishing Concentration, Overcoming Agitation, and Overcoming Lethargy lessons

**Content Updates**
- **FR-006**: System MUST use content from official translation documents (en.md, es.md, de.md, fr.md, ko.md) as source of truth
- **FR-007**: Lesson content MUST include all six main sections from source documents: Essence of Practice, Preparation, Posture, Basic Practice, Regular Sessions, and Advanced Stages
- **FR-008**: System MUST support markdown formatting in lesson content including headers, bold, italic, lists, and code blocks
- **FR-009**: System MUST provide translations for all supported languages (English, Russian, Spanish, German, French, Korean)

**Completion Tracking**
- **FR-010**: System MUST allow users to mark individual lessons as complete
- **FR-011**: System MUST persist lesson completion status in local storage
- **FR-012**: System MUST display a black checkmark (✓) next to completed lesson titles in the list view
- **FR-013**: Completion status MUST persist across app sessions and language changes
- **FR-014**: System MUST prevent duplicate completion records for the same lesson

**Achievements Integration**
- **FR-015**: System MUST award an achievement when a user completes any lesson for the first time
- **FR-016**: System MUST award a category completion achievement when all lessons in a difficulty level are completed
- **FR-017**: System MUST award a master achievement when all lessons across all levels are completed
- **FR-018**: System MUST display achievement celebration modal when achievements are unlocked
- **FR-019**: Achievement awards MUST be idempotent (no duplicate achievements for the same lesson)

**Exercise-Lesson Connection**
- **FR-020**: Meditation preset descriptions MUST reference relevant lessons by name
- **FR-021**: Beginner preset description MUST mention lessons: Preparation, Posture, Breath Counting
- **FR-022**: Intermediate preset description MUST mention lessons: Mindfulness, Observing Mind
- **FR-023**: Advanced preset description MUST mention lessons: Equanimity, Concentration

### Key Entities

- **Lesson**: Represents an educational article about meditation. Attributes: id, titleKey (i18n), summaryKey (i18n), contentKey (i18n), category (beginner/intermediate/advanced), achievementId (optional)
- **LessonCategory**: Represents a difficulty grouping. Values: 'beginner', 'intermediate', 'advanced'. Each category has a display name and contains multiple lessons
- **LessonCompletion**: Represents a user's completion of a lesson. Attributes: lessonId, completedAt (timestamp), userId (implicit from device)
- **LessonAchievement**: Represents an achievement earned for lesson completion. Attributes: achievementId, lessonId (optional for category/master achievements), category (optional), type (lesson/category/master)
- **MeditationPreset**: Represents a guided meditation session. Attributes: id, labelKey, descriptionKey, exerciseIds, totalDurationMin, relatedLessonIds (new)

## Success Criteria *(mandatory)*

<!--
  ACTION REQUIRED: Define measurable success criteria.
  These must be technology-agnostic and measurable.
-->

### Measurable Outcomes

- **SC-001**: Users can identify their appropriate difficulty level within 5 seconds of viewing the lessons page
- **SC-002**: Lesson completion status persists correctly across 100% of app restarts and language switches
- **SC-003**: Users can mark a lesson as complete and see the checkmark appear within 2 seconds
- **SC-004**: Achievement celebration appears within 1 second of marking a lesson complete
- **SC-005**: All lesson content from translation documents is accurately represented with proper formatting
- **SC-006**: Users can navigate from a meditation preset description to a referenced lesson in under 3 taps
- **SC-007**: 90% of users who start reading lessons complete at least one lesson per difficulty level
- **SC-008**: Lesson content loads and displays correctly in all 6 supported languages
