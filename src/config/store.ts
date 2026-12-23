/**
 * 매장 정보. 링크가 null 이면 버튼이 비활성으로 보인다.
 * 주소와 영업시간은 Google 지도에 등록된 내용이므로, 바뀌면 여기도 함께 고친다.
 */
interface StoreConfig {
  readonly name: string;
  readonly address: string;
  readonly hours: string;
  /** Google 지도의 "공유 > 지도 퍼가기"에서 받은 주소 */
  readonly mapEmbedUrl: string;
  readonly links: {
    readonly naverMap: string | null;
    readonly delivery: string | null;
    readonly naverPickup: string | null;
    readonly instagram: string | null;
  };
}

export const STORE: StoreConfig = {
  name: "피트포케 성수점",
  address: "서울 성동구 성수이로 84, 2층",
  hours: "매일 10:00 ~ 20:00",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m5!3m3!1m2!1s0x357ca500233d9599%3A0x6a0b45c7fc802ade!2zRklUUE9LRSjtlLztirjtj6zsvIAp!5e0!3m2!1sko!2skr!5m2!1sko!2skr",
  links: {
    naverMap: "https://map.naver.com/p/entry/place/2008215096",
    delivery: null,
    naverPickup: null,
    instagram: "https://www.instagram.com/fitpoke_official",
  },
};
