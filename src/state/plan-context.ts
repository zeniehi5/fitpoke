import { createContext, useContext } from "react";
import type { Bowl } from "@/features/bowl/bowl";
import type { UserProfile } from "@/types/nutrition";

/**
 * 입력값과 고른 재료. 신체 정보를 저장하지 않는다고 안내하므로
 * 메모리에만 두고 브라우저 저장소에는 쓰지 않는다.
 */
export interface PlanState {
  readonly draft: Partial<UserProfile>;
  readonly bowl: Bowl;
  readonly updateDraft: (values: Partial<UserProfile>) => void;
  readonly setBowl: (bowl: Bowl) => void;
}

export const PlanContext = createContext<PlanState | null>(null);

export function usePlan(): PlanState {
  const state = useContext(PlanContext);
  if (!state) throw new Error("usePlan must be used inside PlanProvider");
  return state;
}

export function toProfile(draft: Partial<UserProfile>): UserProfile | null {
  const { gender, age, height, weight, goal, activityLevel } = draft;
  if (!gender || !age || !height || !weight || !goal || !activityLevel) return null;
  return { gender, age, height, weight, goal, activityLevel };
}
