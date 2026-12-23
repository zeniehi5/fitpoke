import { toast } from "sonner";
import { renderResultCard, type ResultCard } from "./resultCard";

const SHARE_TEXT = "내 목표에 맞춘 포케 한 그릇, 피트포케에서 계산해보세요";

const isCancelled = (error: Error): boolean => error.name === "AbortError";

function download(file: File): void {
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.name;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function saveCard(card: ResultCard): Promise<void> {
  try {
    download(await renderResultCard(card));
    toast("이미지를 저장했어요");
  } catch {
    toast("이미지를 만들지 못했어요. 다시 시도해주세요");
  }
}

/** 파일 공유를 지원하지 않는 브라우저에서는 이미지로 저장한다. */
export async function shareCard(card: ResultCard): Promise<void> {
  try {
    const file = await renderResultCard(card);
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file] });
      return;
    }
    download(file);
    toast("이미지를 저장했어요. 스토리에 올려보세요");
  } catch (error) {
    if (error instanceof Error && isCancelled(error)) return;
    toast("공유하지 못했어요. 이미지 저장을 이용해주세요");
  }
}

export async function shareLink(): Promise<void> {
  const url = window.location.origin;
  try {
    if (navigator.share) {
      await navigator.share({ title: "피트포케", text: SHARE_TEXT, url });
      return;
    }
    await navigator.clipboard.writeText(url);
    toast("링크를 복사했어요");
  } catch (error) {
    if (error instanceof Error && isCancelled(error)) return;
    toast("공유하지 못했어요. 다시 시도해주세요");
  }
}
