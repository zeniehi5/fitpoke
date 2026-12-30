import {
  BASES,
  EXTRA_MAINS,
  EXTRA_TOPPINGS,
  POKES,
  SAUCES,
  TOPPINGS,
  type MenuItem,
} from "@/data/menu";

export type BowlStep =
  | "poke"
  | "base"
  | "sauce"
  | "removed"
  | "extraMain"
  | "extraBase"
  | "extraSauce"
  | "extraTopping";

/** 단계별로 고른 항목 id. removed 는 기본 토핑 중 뺀 것이다. */
export type Bowl = Readonly<Record<BowlStep, readonly string[]>>;

interface StepInfo {
  readonly key: BowlStep;
  readonly title: string;
  readonly hint: string;
  /** 하나만 고르는 단계 */
  readonly single: boolean;
  readonly items: readonly MenuItem[];
}

/** 키오스크에서 고르는 순서 */
export const REQUIRED_STEPS: readonly StepInfo[] = [
  { key: "poke", title: "포케", hint: "1개", single: true, items: POKES },
  { key: "base", title: "베이스", hint: "1개", single: true, items: BASES },
  { key: "sauce", title: "소스", hint: "1개 · 추가는 맨 아래에서", single: true, items: SAUCES },
];

export const TOPPING_STEP: StepInfo = {
  key: "removed",
  title: "토핑",
  hint: "다 들어 있어요. 빼고 싶은 것만 누르세요",
  single: false,
  items: TOPPINGS,
};

export const EXTRA_STEPS: readonly StepInfo[] = [
  { key: "extraMain", title: "메인 추가", hint: "", single: false, items: EXTRA_MAINS },
  { key: "extraBase", title: "베이스 추가", hint: "", single: false, items: BASES },
  { key: "extraSauce", title: "소스 추가", hint: "1개", single: true, items: SAUCES },
  { key: "extraTopping", title: "토핑 추가", hint: "", single: false, items: EXTRA_TOPPINGS },
];

export const EMPTY_BOWL: Bowl = {
  poke: [],
  base: [],
  sauce: [],
  removed: [],
  extraMain: [],
  extraBase: [],
  extraSauce: [],
  extraTopping: [],
};

export function toggleItem(bowl: Bowl, { key, single }: StepInfo, id: string): Bowl {
  const current = bowl[key];
  if (current.includes(id)) {
    return { ...bowl, [key]: current.filter((item) => item !== id) };
  }
  return { ...bowl, [key]: single ? [id] : [...current, id] };
}

/** 아직 고르지 않은 첫 필수 단계. 다 골랐으면 undefined. */
export const missingStep = (bowl: Bowl): StepInfo | undefined =>
  REQUIRED_STEPS.find(({ key }) => bowl[key].length === 0);

const namesOf = (bowl: Bowl, { key, items }: StepInfo): readonly string[] =>
  items.filter(({ id }) => bowl[key].includes(id)).map(({ name }) => name);

export const countExtras = (bowl: Bowl): number =>
  EXTRA_STEPS.reduce((count, { key }) => count + bowl[key].length, 0);

export interface OrderLine {
  readonly title: string;
  readonly value: string;
}

/** 포케 이름을 뺀 구성. 키오스크 순서대로 적고, 추가는 고른 것만 적는다. */
export function compositionLines(bowl: Bowl): readonly OrderLine[] {
  const line = (step: StepInfo): OrderLine => ({
    title: step.title,
    value: namesOf(bowl, step).join(", "),
  });
  const removed = namesOf(bowl, TOPPING_STEP);

  return [
    ...REQUIRED_STEPS.slice(1).map(line),
    removed.length > 0
      ? { title: "토핑 빼기", value: removed.join(", ") }
      : { title: "토핑", value: `기본 ${TOPPINGS.length}가지 모두` },
    ...EXTRA_STEPS.map(line).filter(({ value }) => value),
  ];
}

export function bowlName(bowl: Bowl): string {
  return `${namesOf(bowl, REQUIRED_STEPS[0]).join("")} 포케`;
}

/** 베이스와 소스를 한 줄로 */
export const bowlSummary = (bowl: Bowl): string =>
  REQUIRED_STEPS.slice(1)
    .flatMap((step) => namesOf(bowl, step))
    .join(" · ");
