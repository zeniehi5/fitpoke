import type { NutritionGoals, UserProfile } from "@/types/nutrition";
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
  readonly meal: NutritionGoals;
}

export function createPlan(profile: UserProfile): NutritionPlan {
  const { gender, height, weight, age, activityLevel, goal } = profile;
  const bmr = calculateBMR(gender, height, weight, age);
  const maintenanceCalories = calculateRecommendedCalories(bmr, activityLevel);
  const dailyCalories = calculateTargetCalories(maintenanceCalories, goal);

  return {
    bmi: calculateBMI(height, weight),
    bmr,
    maintenanceCalories,
    dailyCalories,
    meal: calculateMealGoals(dailyCalories, goal),
  };
}
