import type { ActivityLevel, Goal } from "@/utils/calculator";

/**
 * 임시 영양 설정.
 * 끼니 수, 칼로리 보정, 탄단지 비율은 피트포케 대표와 확정한 뒤 이 파일만 바꾸면 된다.
 * 재료별 영양 수치는 src/data 에 있으며 마찬가지로 임시값이다.
 */

/** 한 끼 권장량 = 하루 목표 / MEALS_PER_DAY */
export const MEALS_PER_DAY = 3;

interface GoalProfile {
  readonly label: string;
  readonly description: string;
  readonly calorieFactor: number;
  /** 에너지 비율. 합이 1이어야 한다. */
  readonly macros: {
    readonly carbs: number;
    readonly protein: number;
    readonly fat: number;
  };
}

export const GOAL_PROFILES: Readonly<Record<Goal, GoalProfile>> = {
  "fat-loss": {
    label: "다이어트",
    description: "체지방은 줄이고 근육은 지키고 싶어요",
    calorieFactor: 0.8,
    macros: { carbs: 0.4, protein: 0.35, fat: 0.25 },
  },
  "lean-massup": {
    label: "린매스업",
    description: "군살 없이 근육만 천천히 늘리고 싶어요",
    calorieFactor: 1.1,
    macros: { carbs: 0.45, protein: 0.3, fat: 0.25 },
  },
  bulkup: {
    label: "벌크업",
    description: "체중과 근육량을 확실하게 늘리고 싶어요",
    calorieFactor: 1.2,
    macros: { carbs: 0.5, protein: 0.25, fat: 0.25 },
  },
};

export const ACTIVITY_PROFILES: Readonly<
  Record<ActivityLevel, { readonly label: string; readonly description: string }>
> = {
  sedentary: { label: "좌식 생활", description: "운동은 거의 하지 않아요" },
  light: { label: "가벼운 활동", description: "주 1~3회 운동해요" },
  moderate: { label: "보통 활동", description: "주 3~5회 운동해요" },
  active: { label: "활발한 활동", description: "주 6~7회 운동해요" },
  "very-active": {
    label: "매우 활발한 활동",
    description: "하루 2회 이상 또는 몸 쓰는 일",
  },
};
