import beef from "@/assets/pokes/beef.webp";
import chickenBreast from "@/assets/pokes/chicken-breast.webp";
import chickenThigh from "@/assets/pokes/chicken-thigh.webp";
import salmon from "@/assets/pokes/salmon.webp";
import shrimp from "@/assets/pokes/shrimp.webp";
import smokedDuck from "@/assets/pokes/smoked-duck.webp";
import spicyPork from "@/assets/pokes/spicy-pork.webp";
import tofuMushroom from "@/assets/pokes/tofu-mushroom.webp";
import tuna from "@/assets/pokes/tuna.webp";
import type { PokeId } from "./menu";

/** 위에서 찍어 그릇에 맞춰 자른 정사각형 사진. 없는 메뉴는 심볼로 보여준다. */
const POKE_PHOTOS: Readonly<Partial<Record<PokeId, string>>> = {
  salmon,
  tuna,
  beef,
  shrimp,
  "smoked-duck": smokedDuck,
  "chicken-thigh": chickenThigh,
  "chicken-breast": chickenBreast,
  "tofu-mushroom": tofuMushroom,
  "spicy-pork": spicyPork,
};

export const pokePhoto = (id: string | undefined): string | undefined =>
  Object.entries(POKE_PHOTOS).find(([key]) => key === id)?.[1];
