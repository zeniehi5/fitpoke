/**
 * 피트포케 성수점의 포케 메뉴. 순서는 키오스크 주문 순서를 따른다.
 * 재료별 영양 정보는 아직 받지 못해 넣지 않았다.
 */
export interface MenuItem {
  readonly id: string;
  readonly name: string;
}

export const POKES = [
  { id: "salmon", name: "생연어" },
  { id: "tuna", name: "참치" },
  { id: "beef", name: "비프" },
  { id: "shrimp", name: "쉬림프" },
  { id: "smoked-duck", name: "훈제오리" },
  { id: "chicken-thigh", name: "닭다리살" },
  { id: "chicken-breast", name: "닭가슴살" },
  { id: "tofu-mushroom", name: "두부&버섯" },
  { id: "spicy-pork", name: "제육" },
] as const satisfies readonly MenuItem[];

export const BASES = [
  { id: "brown-rice", name: "현미보리밥" },
  { id: "buckwheat-noodle", name: "메밀면" },
  { id: "tofu-noodle", name: "두부면" },
  { id: "salad", name: "샐러드만" },
] as const satisfies readonly MenuItem[];

export const SAUCES = [
  { id: "garlic-cream", name: "갈릭 크림" },
  { id: "signature-blend", name: "시그니처 블렌드" },
  { id: "sriracha-cream", name: "스리라차 크림" },
  { id: "jalapeno-cream", name: "할라피뇨 크림" },
  { id: "cheongyang-oil", name: "청양 오일" },
  { id: "sriracha-oil", name: "스리라차 오일" },
  { id: "sesame-oil", name: "참깨 오일" },
  { id: "cheongyang-soy", name: "청양 소이" },
  { id: "lemon-yuzu", name: "레몬 유자" },
  { id: "salt-pepper", name: "솔트&페퍼" },
] as const satisfies readonly MenuItem[];

/** 처음부터 모두 들어 있고, 원하지 않는 것만 뺀다. */
export const TOPPINGS = [
  { id: "chickpea", name: "병아리콩" },
  { id: "furikake", name: "후리가케" },
  { id: "onion-flake", name: "어니언 후레이크" },
  { id: "tomato", name: "토마토" },
  { id: "egg-crumb", name: "에그크럼" },
  { id: "red-onion", name: "적양파" },
  { id: "corn", name: "옥수수" },
  { id: "crab", name: "게살" },
  { id: "seaweed", name: "해초" },
] as const satisfies readonly MenuItem[];

export const EXTRA_MAINS = [
  { id: "salmon", name: "생연어" },
  { id: "tuna", name: "참치" },
  { id: "beef", name: "비프" },
  { id: "shrimp", name: "쉬림프" },
  { id: "smoked-duck", name: "훈제오리" },
  { id: "chicken-thigh", name: "닭다리살" },
  { id: "chicken-breast", name: "닭가슴살" },
  { id: "tofu", name: "두부" },
  { id: "mushroom", name: "버섯" },
  { id: "spicy-pork", name: "제육" },
] as const satisfies readonly MenuItem[];

export const EXTRA_TOPPINGS = [
  { id: "pumpkin-mash", name: "단호박 메쉬" },
  { id: "avocado-mash", name: "아보카도 메쉬" },
] as const satisfies readonly MenuItem[];

export type PokeId = (typeof POKES)[number]["id"];
export type BaseId = (typeof BASES)[number]["id"];
export type SauceId = (typeof SAUCES)[number]["id"];
