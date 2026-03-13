# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Monk Mode is a React Native meditation timer app built with Expo SDK 54, featuring Anapanasati meditation exercises with stage-by-stage guidance, streak tracking, achievements, and structured lessons. Supports 6 languages (en, ru, es, fr, de, ko).

## Tech Stack

- React Native 0.81.5 + Expo SDK 54 + TypeScript (strict)
- Expo Router v6 (file-based routing)
- AsyncStorage for all persistence (no backend)
- Custom i18n system with expo-localization

## Repository Structure

Monorepo with the mobile app at `apps/mobile/`. All source code lives under `apps/mobile/app/`. Feature specifications live in `specs/`.

Key directories inside `apps/mobile/app/`:
- `data/` — exercise, preset, and lesson definitions
- `services/` — i18n, storage, timer, streaks, achievements, audio, lesson completion
- `components/` — reusable UI (LanguageSwitcher, MarkdownText, AchievementGrid, etc.)
- `locales/` — translation JSON files (en.json is the master, 337+ keys)
- `lessons/` — lesson pages (index.tsx for list, [id].tsx for detail)

## Development Commands

All commands run from `apps/mobile/`:

```bash
npm install          # Install dependencies
npm start            # Start Expo dev server
npm run ios          # Run on iOS simulator
npm run android      # Run on Android emulator
npx tsc --noEmit     # Type check (no lint/test setup yet)
```

## Architecture Notes

**Routing**: File-based via Expo Router. Root layout (`_layout.tsx`) initializes i18n. Pages: `/` (home), `/preset` (difficulty selection), `/player` (timer), `/lessons` (list), `/lessons/[id]` (detail), `/activity` (streaks/achievements), `/summary` (session recap).

**i18n**: `services/i18n.ts` — auto-detects device locale, falls back to English. Use `t('key')` for translations. All lesson/exercise content is in locale JSON files, not hardcoded.

**Timer**: `services/timer.ts` — MeditationTimer class with wall-clock reconciliation to handle app backgrounding.

**Achievements**: `services/achievements.ts` — 9 achievements unlocked by session count, streak length, and lesson completion. Achievement definitions and unlock logic are in one file.

**Storage keys**: All prefixed with `@monk_mode:` (streaks, achievements, language, lesson_completion:{id}, last_session, sound_enabled, lessons_scroll_position).

**Data model**: Exercises have stages with timing/technique. Lessons have categories (beginner/intermediate/advanced). Presets bundle exercises by difficulty.

## Adding Content

- **Translations**: Add keys to `locales/en.json`, then to all other locale files. Use `t('your.key')` in components.
- **Exercises**: Define in `data/exercises.ts` with stages array.
- **Lessons**: Define in `data/lessons.ts` with category grouping, add content to locale files.
- **Presets**: Edit `data/presets.ts` to change exercise bundles.
