import {
  BMI_BANDS,
  FAT_RATIO,
  GOAL_PROFILES,
  MEALS_PER_DAY,
  PROTEIN_BMI_CAP,
} from "@/config/nutrition";
import type { Macros } from "@/types/nutrition";

export type Gender = "male" | "female";
export type ActivityLevel = "sedentary" | "light" | "moderate" | "active" | "very-active";
export type Goal = "lean-massup" | "bulkup" | "fat-loss";

/**
 * BMI = weight / (height in meter)^2
 */
export function calculateBMI(height: number, weight: number): number {
  if (height <= 0) {
    throw new Error("Height must be greater than 0 for BMI calculation.");
  }

  const bmi = weight / Math.pow(height / 100, 2);
  return Math.round(bmi * 10) / 10;
}

/**
 * BMR 계산
 */
export function calculateBMR(
  gender: Gender,
  height: number,
  weight: number,
  age: number
): number {
  let bmr: number;
  if (gender === "male") {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  return Math.round(bmr * 10) / 10;
}

/**
 * 하루 권장 섭취 칼로리
 */
export function calculateRecommendedIntake(bmr: number): number {
  const activityFactor = 1.2;
  return Math.round(bmr * activityFactor);
}

/**
 * 활동 수준에 따른 하루 권장 칼로리 계산
 */
export function calculateRecommendedCalories(bmr: number, activityLevel: ActivityLevel): number {
  const activityFactors = {
    "sedentary": 1.2,      // 좌식 생활
    "light": 1.375,        // 가벼운 활동
    "moderate": 1.55,      // 보통 활동
    "active": 1.725,       // 활발한 활동
    "very-active": 1.9     // 매우 활발한 활동
  };
  
  const factor = activityFactors[activityLevel] || 1.2;
  return Math.round(bmr * factor);
}

/** 반올림한 BMI가 속한 구간 */
export function getBmiBand(bmi: number) {
  return BMI_BANDS.find(({ below }) => bmi < below) ?? BMI_BANDS[BMI_BANDS.length - 1];
}

/**
 * 목표와 BMI를 반영한 하루 목표 칼로리
 */
export function calculateTargetCalories(
  maintenanceCalories: number,
  goal: Goal,
  bmi: number
): number {
  return Math.round(maintenanceCalories * getBmiBand(bmi).calorieFactor[goal]);
}

/**
 * 한 끼 영양 목표. 단백질은 체중, 지방은 칼로리 비율로 정하고 나머지를 탄수화물로 채운다.
 */
export function calculateMealGoals(
  dailyCalories: number,
  goal: Goal,
  height: number,
  weight: number
): Macros {
  const cappedWeight = Math.min(weight, PROTEIN_BMI_CAP * (height / 100) ** 2);
  const protein = cappedWeight * GOAL_PROFILES[goal].proteinPerKg;
  const fatCalories = dailyCalories * FAT_RATIO;
  const carbs = Math.max((dailyCalories - fatCalories - protein * 4) / 4, 0);

  return {
    calories: Math.round(dailyCalories / MEALS_PER_DAY),
    carbs: Math.round(carbs / MEALS_PER_DAY),
    protein: Math.round(protein / MEALS_PER_DAY),
    fat: Math.round(fatCalories / 9 / MEALS_PER_DAY),
  };
}
