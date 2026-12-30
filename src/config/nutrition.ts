import type { ActivityLevel, Goal } from "@/utils/calculator";

/**
 * 임시 영양 설정.
 * 아래 숫자는 피트포케 대표와 확정한 뒤 이 파일만 바꾸면 된다.
 */

/** 한 끼 권장량 = 하루 목표 / MEALS_PER_DAY */
export const MEALS_PER_DAY = 3;

interface GoalProfile {
  readonly label: string;
  readonly description: string;
  /** 체중 1kg당 하루 단백질(g) */
  readonly proteinPerKg: number;
}

export const GOAL_PROFILES: Readonly<Record<Goal, GoalProfile>> = {
  "fat-loss": {
    label: "다이어트",
    description: "체지방은 줄이고 근육은 지키고 싶어요",
    proteinPerKg: 1.6,
  },
  "lean-massup": {
    label: "린매스업",
    description: "군살 없이 근육만 천천히 늘리고 싶어요",
    proteinPerKg: 1.8,
  },
  bulkup: {
    label: "벌크업",
    description: "체중과 근육량을 확실하게 늘리고 싶어요",
    proteinPerKg: 1.8,
  },
};

/** 하루 칼로리 중 지방의 비율. 단백질과 지방을 뺀 나머지가 탄수화물이다. */
export const FAT_RATIO = 0.25;

/** 이 BMI 이상이면 단백질을 실제 체중 대신 이 BMI일 때의 체중으로 계산한다. */
export const PROTEIN_BMI_CAP = 25;

/** 이 BMI 이상이면 근육량 때문에 높게 나올 수 있다고 안내한다. */
export const MUSCLE_NOTE_BMI = 25;

interface BmiBand {
  readonly label: string;
  readonly range: string;
  /** 이 값 미만까지 해당한다. */
  readonly below: number;
  /** 목표별 하루 칼로리 = 유지 칼로리 × 이 값 */
  readonly calorieFactor: Readonly<Record<Goal, number>>;
}

/** 구분은 WHO 국제 표준 */
export const BMI_BANDS: readonly BmiBand[] = [
  {
    label: "저체중",
    range: "18.5 미만",
    below: 18.5,
    calorieFactor: { "fat-loss": 1, "lean-massup": 1.1, bulkup: 1.2 },
  },
  {
    label: "정상",
    range: "18.5~24.9",
    below: 25,
    calorieFactor: { "fat-loss": 0.85, "lean-massup": 1.05, bulkup: 1.15 },
  },
  {
    label: "과체중",
    range: "25~29.9",
    below: 30,
    calorieFactor: { "fat-loss": 0.8, "lean-massup": 1.05, bulkup: 1.1 },
  },
  {
    label: "비만",
    range: "30 이상",
    below: Infinity,
    calorieFactor: { "fat-loss": 0.8, "lean-massup": 1, bulkup: 1.05 },
  },
];

export const ACTIVITY_PROFILES: Readonly<
  Record<ActivityLevel, { readonly label: string; readonly description: string }>
> = {
  sedentary: { label: "운동 거의 안 해요", description: "주로 앉아서 지내요" },
  light: { label: "가끔 운동해요", description: "주 1~3회" },
  moderate: { label: "꾸준히 운동해요", description: "주 3~5회" },
  active: { label: "거의 매일 운동해요", description: "주 6~7회" },
  "very-active": {
    label: "운동량이 아주 많아요",
    description: "하루 2회 이상 격한 운동 즐겨요",
  },
};
