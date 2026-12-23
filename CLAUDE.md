# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

FitPoke (피트포케) is a health-focused poke bowl recommendation service built with React, TypeScript, Vite, and TailwindCSS. The application provides personalized meal recommendations based on user nutritional requirements.

## Development Commands

```bash
# Install dependencies
yarn install

# Start development server
yarn dev

# Build for production
yarn build

# Run linting
yarn lint

# Preview production build
yarn preview
```

## Architecture

### Tech Stack
- **Frontend Framework**: React 19 with React Router for routing
- **Build Tool**: Vite 7 with React plugin
- **Language**: TypeScript 5.8
- **Styling**: TailwindCSS v4 with Vite plugin integration
- **UI Components**: Shadcn/ui components with Radix UI primitives
- **Forms**: React Hook Form with Zod validation

### Project Structure
- `/src/pages/` - Landing, GoalStep, BodyStep, ActivityStep, Calculating, Result, BowlBuilder, BowlComplete
- `/src/components/app/` - App-specific components (screen frame, choice cards, pills, macro gauges)
- `/src/components/ui/` - Shadcn UI components
- `/src/config/nutrition.ts` - Provisional meals per day, calorie factors and macro ratios (to be confirmed with the store owner)
- `/src/config/store.ts` - Store info and links; `null` links render as disabled
- `/src/features/bowl/` - Bowl model, recommendation and ingredient tips
- `/src/features/share/` - Result card image and sharing
- `/src/state/` - In-memory user input and bowl selection
- `/src/utils/` - BMI/BMR/calorie calculations and `createPlan`
- `/src/data/` - Ingredients (provisional nutrition values)
- `@/` - Path alias for `/src/` directory

### Key Features
1. **Flow**: `/` → `/start/goal` → `/start/body` → `/start/activity` → `/calculating` → `/result` → (`/build`) → `/bowl`
2. **Recommendation** (`src/features/bowl/recommend.ts`): finds the ingredient combination with the smallest relative gap to the per-meal calories and macros
3. **Privacy**: the UI tells users body info is not stored, so input lives in memory only and a refresh restarts the flow. Do not write it to browser storage.

### Configuration Notes
- Uses Vite's path aliasing with `@/` pointing to `src/`
- TailwindCSS configured with CSS variables; brand colors are tokens in `src/index.css`
- Shadcn components use New York style with Lucide icons
- No test framework currently configured