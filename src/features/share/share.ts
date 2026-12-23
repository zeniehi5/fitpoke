import { toast } from "sonner";
import { IS_ANDROID, IS_IN_APP, IS_IOS } from "./device";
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

export const canShareFile = (file: File): boolean =>
  navigator.canShare?.({ files: [file] }) ?? false;

/** 공유 창을 띄운다. 띄우지 못했으면 false. 사용자가 닫은 것은 띄운 것으로 본다. */
export async function shareFile(file: File): Promise<boolean> {
  if (!canShareFile(file)) return false;
  try {
    await navigator.share({ files: [file] });
    return true;
  } catch (error) {
    return error instanceof Error && isCancelled(error);
  }
}

async function render(card: ResultCard): Promise<File | null> {
  try {
    return await renderResultCard(card);
  } catch {
    toast("이미지를 만들지 못했어요. 다시 시도해주세요");
    return null;
  }
}

/** 내려받는다. 내려받기가 어려운 환경이면 직접 저장할 파일을 돌려준다. */
function downloadOrReturn(file: File): File | null {
  if (IS_IOS || IS_IN_APP) return file;
  download(file);
  toast(
    IS_ANDROID
      ? "이미지를 저장했어요. 갤러리에서 확인해보세요"
      : "이미지를 저장했어요"
  );
  return null;
}

/**
 * 웹에서는 사진 앱에 바로 저장할 수 없다. 아이폰은 공유 창의 "이미지 저장"으로,
 * 그 외에는 내려받기로 저장한다. 둘 다 안 되면 직접 저장할 파일을 돌려준다.
 */
export async function saveCard(card: ResultCard): Promise<File | null> {
  const file = await render(card);
  if (!file) return null;
  if (IS_IOS && (await shareFile(file))) return null;
  return downloadOrReturn(file);
}

export async function shareCard(card: ResultCard): Promise<File | null> {
  const file = await render(card);
  if (!file || (await shareFile(file))) return null;
  return downloadOrReturn(file);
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
