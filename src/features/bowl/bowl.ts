import { baseToppings } from "@/data/baseToppings";
import { mainToppings } from "@/data/mainToppings";
import { sauceToppings } from "@/data/sauceToppings";
import { toppingItems } from "@/data/toppingItems";
import type { Topping } from "@/data/toppingTypes";

export type BowlSection = "base" | "main" | "topping" | "sauce";

/** 섹션별로 고른 재료 id */
export type Bowl = Readonly<Record<BowlSection, readonly string[]>>;

export interface Macros {
  readonly calories: number;
  readonly carbs: number;
  readonly protein: number;
  readonly fat: number;
}

interface SectionInfo {
  readonly key: BowlSection;
  readonly title: string;
  readonly shortTitle: string;
  readonly hint: string;
  readonly items: readonly Topping[];
}

export const BOWL_SECTIONS: readonly SectionInfo[] = [
  { key: "base", title: "베이스", shortTitle: "베이스", hint: "1개 필수", items: baseToppings },
  { key: "main", title: "메인 단백질", shortTitle: "메인", hint: "1개 이상", items: mainToppings },
  { key: "topping", title: "토핑", shortTitle: "토핑", hint: "자유 선택", items: toppingItems },
  { key: "sauce", title: "소스", shortTitle: "소스", hint: "1개 추천", items: sauceToppings },
];

export const EMPTY_BOWL: Bowl = { base: [], main: [], topping: [], sauce: [] };

const ZERO: Macros = { calories: 0, carbs: 0, protein: 0, fat: 0 };

export function addMacros(a: Macros, b: Macros): Macros {
  return {
    calories: a.calories + b.calories,
    carbs: a.carbs + b.carbs,
    protein: a.protein + b.protein,
    fat: a.fat + b.fat,
  };
}

/** 데이터에 적힌 순서대로 고른 재료를 돌려준다. */
export function bowlItems(bowl: Bowl, section: BowlSection): readonly Topping[] {
  const info = BOWL_SECTIONS.find(({ key }) => key === section);
  return info?.items.filter(({ id }) => bowl[section].includes(id)) ?? [];
}

export function sumBowl(bowl: Bowl): Macros {
  return BOWL_SECTIONS.flatMap(({ key }) => bowlItems(bowl, key)).reduce<Macros>(
    addMacros,
    ZERO
  );
}

/** 베이스는 하나만, 나머지는 여러 개 고를 수 있다. */
export function toggleItem(bowl: Bowl, section: BowlSection, id: string): Bowl {
  const current = bowl[section];
  if (current.includes(id)) {
    return { ...bowl, [section]: current.filter((item) => item !== id) };
  }
  return { ...bowl, [section]: section === "base" ? [id] : [...current, id] };
}

export function isBowlReady(bowl: Bowl): boolean {
  return bowl.base.length === 1 && bowl.main.length > 0;
}

export function bowlName(bowl: Bowl): string {
  return [...bowlItems(bowl, "main"), ...bowlItems(bowl, "base")]
    .map(({ name }) => name)
    .concat("포케")
    .join(" ");
}
