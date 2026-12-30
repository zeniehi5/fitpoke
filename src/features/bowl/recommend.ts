import type { BaseId, PokeId, SauceId } from "@/data/menu";
import type { Goal } from "@/utils/calculator";
import { EMPTY_BOWL, type Bowl } from "./bowl";

const pick = (poke: PokeId, base: BaseId, sauce: SauceId): Bowl => ({
  ...EMPTY_BOWL,
  poke: [poke],
  base: [base],
  sauce: [sauce],
});

/**
 * 목표별 추천 조합 (임시, 피트포케 대표 확인 전).
 * 재료별 영양 정보를 받으면 한 끼 목표에 맞춰 계산하는 방식으로 바꾼다.
 */
export const RECOMMENDATIONS: Readonly<Record<Goal, Bowl>> = {
  "fat-loss": pick("chicken-breast", "salad", "lemon-yuzu"),
  "lean-massup": pick("shrimp", "buckwheat-noodle", "cheongyang-soy"),
  bulkup: pick("beef", "brown-rice", "sesame-oil"),
};
