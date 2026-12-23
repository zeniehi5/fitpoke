import storePhoto from "@/assets/images/store.jpg";

/**
 * 매장 정보. 링크가 null 이면 버튼이 비활성으로 보인다.
 * 주소와 영업시간은 Google 지도에 등록된 내용이므로, 바뀌면 여기도 함께 고친다.
 */
interface StoreConfig {
  readonly name: string;
  readonly address: string;
  readonly hours: string;
  /** 매장 사진. null 이면 사진 자리를 보여주지 않는다. */
  readonly photo: string | null;
  readonly links: {
    readonly naverMap: string | null;
    readonly googleMap: string | null;
    readonly delivery: string | null;
    readonly naverPickup: string | null;
    readonly instagram: string | null;
  };
}

export const STORE: StoreConfig = {
  name: "피트포케 성수점",
  address: "서울 성동구 성수이로 84, 2층",
  hours: "매일 10:00 ~ 20:00",
  photo: storePhoto,
  links: {
    naverMap: "https://map.naver.com/p/entry/place/2008215096",
    googleMap: "https://www.google.com/maps?cid=7641277918001244894",
    delivery: null,
    naverPickup: null,
    instagram: "https://www.instagram.com/fitpoke_official",
  },
};
