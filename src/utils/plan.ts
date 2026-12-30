import type { Macros, UserProfile } from "@/types/nutrition";
import {
  calculateBMI,
  calculateBMR,
  calculateMealGoals,
  calculateRecommendedCalories,
  calculateTargetCalories,
} from "./calculator";

export interface NutritionPlan {
  readonly bmi: number;
  readonly bmr: number;
  readonly maintenanceCalories: number;
  readonly dailyCalories: number;
  readonly meal: Macros;
}

export function createPlan(profile: UserProfile): NutritionPlan {
  const { gender, height, weight, age, activityLevel, goal } = profile;
  const bmi = calculateBMI(height, weight);
  const bmr = calculateBMR(gender, height, weight, age);
  const maintenanceCalories = calculateRecommendedCalories(bmr, activityLevel);
  const dailyCalories = calculateTargetCalories(maintenanceCalories, goal, bmi);

  return {
    bmi,
    bmr,
    maintenanceCalories,
    dailyCalories,
    meal: calculateMealGoals(dailyCalories, goal, height, weight),
  };
}
