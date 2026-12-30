import type { ActivityLevel, Gender, Goal } from "@/utils/calculator";

export interface UserProfile {
  gender: Gender;
  age: number;
  height: number;
  weight: number;
  goal: Goal;
  activityLevel: ActivityLevel;
}

/** 칼로리(kcal)와 탄단지(g) */
export interface Macros {
  readonly calories: number;
  readonly carbs: number;
  readonly protein: number;
  readonly fat: number;
}
