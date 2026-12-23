import type { Topping } from "@/data/toppingTypes";
import {
  addMacros,
  BOWL_SECTIONS,
  sumBowl,
  type Bowl,
  type BowlSection,
  type Macros,
} from "./bowl";

const MAX_MAINS = 2;
const MAX_TOPPINGS = 3;
/** 목표에서 이 비율 안쪽이면 맞는 것으로 본다. */
const ON_TARGET = 0.1;
const FIT_HIGH = 0.15;
const FIT_MEDIUM = 0.3;

const MACRO_LABELS = {
  protein: "단백질이",
  carbs: "탄수화물이",
  fat: "지방이",
} as const;

type MacroKey = keyof typeof MACRO_LABELS;
const MACRO_KEYS: readonly MacroKey[] = ["protein", "carbs", "fat"];

const relativeGap = (value: number, goal: number): number =>
  goal > 0 ? (value - goal) / goal : 0;

/** 목표와의 거리. 0이면 정확히 일치. */
export function distance(total: Macros, goals: Macros): number {
  return (
    relativeGap(total.calories, goals.calories) ** 2 +
    relativeGap(total.carbs, goals.carbs) ** 2 +
    relativeGap(total.protein, goals.protein) ** 2 +
    relativeGap(total.fat, goals.fat) ** 2
  );
}

interface Combo {
  readonly ids: readonly string[];
  readonly total: Macros;
}

const NOTHING: Combo = {
  ids: [],
  total: { calories: 0, carbs: 0, protein: 0, fat: 0 },
};

/** 재료를 0개부터 max개까지 고르는 모든 조합 */
function combosUpTo(items: readonly Topping[], max: number): readonly Combo[] {
  return items.reduce<readonly Combo[]>(
    (combos, item) => [
      ...combos,
      ...combos
        .filter(({ ids }) => ids.length < max)
        .map(({ ids, total }) => ({
          ids: [...ids, item.id],
          total: addMacros(total, item),
        })),
    ],
    [NOTHING]
  );
}

const itemsOf = (section: BowlSection): readonly Topping[] =>
  BOWL_SECTIONS.find(({ key }) => key === section)?.items ?? [];

function crossCombos(a: readonly Combo[], b: readonly Combo[]) {
  return a.flatMap((left) =>
    b.map((right) => ({ left, right, total: addMacros(left.total, right.total) }))
  );
}

/** 한 끼 목표에 가장 가까운 조합을 찾는다 (메인 1~2개, 토핑 최대 3개, 소스 1개). */
export function recommendBowl(goals: Macros): Bowl {
  const required = (section: BowlSection, max: number) =>
    combosUpTo(itemsOf(section), max).filter(({ ids }) => ids.length > 0);

  const cores = crossCombos(required("base", 1), required("main", MAX_MAINS));
  const extras = crossCombos(
    combosUpTo(itemsOf("topping"), MAX_TOPPINGS),
    required("sauce", 1)
  );

  let best = { core: cores[0], extra: extras[0], score: Infinity };
  for (const core of cores) {
    for (const extra of extras) {
      const score = distance(addMacros(core.total, extra.total), goals);
      if (score < best.score) best = { core, extra, score };
    }
  }

  return {
    base: best.core.left.ids,
    main: best.core.right.ids,
    topping: best.extra.left.ids,
    sauce: best.extra.right.ids,
  };
}

/** 가장 많이 벗어난 항목을 기준으로 한 적합도 문구 */
export function fitLabel(total: Macros, goals: Macros): string {
  const worst = Math.max(
    ...(["calories", ...MACRO_KEYS] as const).map((key) =>
      Math.abs(relativeGap(total[key], goals[key]))
    )
  );
  if (worst <= FIT_HIGH) return "목표 적합도 높음";
  if (worst <= FIT_MEDIUM) return "목표 적합도 보통";
  return "목표에 가장 가까운 조합";
}

export interface BowlTip {
  readonly title: string;
  readonly description: string;
  readonly add: { readonly section: BowlSection; readonly item: Topping } | null;
}

/** 목표에 견줘 이 영양소를 가장 많이 채워주는 재료인지 (단백질은 메인이면 충분하다) */
function isGoodSource(item: Topping, section: BowlSection, key: MacroKey, goals: Macros) {
  if (item[key] <= 0) return false;
  if (key === "protein" && section === "main") return true;
  const share = (macro: MacroKey) => item[macro] / goals[macro];
  return MACRO_KEYS.every((macro) => share(macro) <= share(key));
}

/** 부족한 영양소를 채울 재료 하나를 제안한다. */
export function getBowlTip(bowl: Bowl, goals: Macros): BowlTip {
  const total = sumBowl(bowl);
  const gaps = MACRO_KEYS.map((key) => ({
    key,
    ratio: relativeGap(total[key], goals[key]),
    grams: Math.round(Math.abs(total[key] - goals[key])),
  }));

  const shortest = gaps.reduce((a, b) => (b.ratio < a.ratio ? b : a));
  if (shortest.ratio < -ON_TARGET) {
    const current = distance(total, goals);
    const best = (["main", "topping"] as const)
      .flatMap((section) =>
        itemsOf(section)
          .filter(({ id }) => !bowl[section].includes(id))
          .filter((item) => isGoodSource(item, section, shortest.key, goals))
          .map((item) => ({
            section,
            item,
            score: distance(addMacros(total, item), goals),
          }))
      )
      .filter(({ score }) => score < current)
      .sort((a, b) => a.score - b.score)
      .at(0);

    return {
      title: `${MACRO_LABELS[shortest.key]} 목표보다 ${shortest.grams}g 부족해요`,
      description: best
        ? "아래 재료를 추가하면 목표에 더 가까워져요"
        : "다른 재료로 바꾸면 목표에 더 가까워질 수 있어요",
      add: best ? { section: best.section, item: best.item } : null,
    };
  }

  const highest = gaps.reduce((a, b) => (b.ratio > a.ratio ? b : a));
  if (highest.ratio > ON_TARGET) {
    return {
      title: `${MACRO_LABELS[highest.key]} 목표보다 ${highest.grams}g 많아요`,
      description: "재료를 하나 빼거나 바꾸면 목표에 더 가까워져요",
      add: null,
    };
  }

  return {
    title: "목표에 딱 맞는 조합이에요",
    description: "탄수화물, 단백질, 지방이 모두 목표에 가까워요",
    add: null,
  };
}
