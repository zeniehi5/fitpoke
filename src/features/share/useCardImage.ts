import { useState } from "react";
import type { ResultCard } from "./resultCard";
import { saveCard, shareCard } from "./share";

/** 자동으로 저장할 수 없으면 직접 저장할 이미지를 preview 로 돌려준다. */
export function useCardImage(card: ResultCard) {
  const [preview, setPreview] = useState<File | null>(null);
  return {
    preview,
    closePreview: () => setPreview(null),
    save: async () => setPreview(await saveCard(card)),
    share: async () => setPreview(await shareCard(card)),
  };
}
