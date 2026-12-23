/**
 * 매장 정보. 확정되기 전에는 null 로 두며, 링크가 null 이면 버튼이 비활성으로 보인다.
 */
interface StoreConfig {
  readonly name: string;
  readonly info: string | null;
  readonly links: {
    readonly naverMap: string | null;
    readonly delivery: string | null;
    readonly naverPickup: string | null;
    readonly instagram: string | null;
  };
}

export const STORE: StoreConfig = {
  name: "피트포케",
  info: null,
  links: {
    naverMap: null,
    delivery: null,
    naverPickup: null,
    instagram: null,
  },
};
