import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { canShareFile, shareFile } from "./share";

interface SaveImageDialogProps {
  readonly file: File | null;
  readonly onClose: () => void;
}

/** 이미지를 길게 눌러 직접 저장하는 창 */
export function SaveImageDialog({ file, onClose }: SaveImageDialogProps) {
  const [src, setSrc] = useState<string | null>(null);

  // 앱 안의 브라우저는 blob 주소의 이미지를 저장하지 못할 수 있어 data 주소를 쓴다.
  useEffect(() => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () =>
      setSrc(typeof reader.result === "string" ? reader.result : null);
    reader.readAsDataURL(file);
    return () => {
      reader.abort();
      setSrc(null);
    };
  }, [file]);

  const openShareSheet = async (target: File) => {
    if (await shareFile(target)) onClose();
  };

  return (
    <Dialog open={file !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-[350px] justify-items-center gap-4 rounded-2xl p-5">
        <DialogHeader className="text-center sm:text-center">
          <DialogTitle>이미지를 길게 눌러 저장하세요</DialogTitle>
          <DialogDescription className="text-[13px]">
            저장이 안 되면 화면을 캡처하거나 Safari, Chrome에서 열어주세요
          </DialogDescription>
        </DialogHeader>
        {src && (
          <img
            src={src}
            alt="나만의 포케 카드"
            className="max-h-[55dvh] rounded-xl border [-webkit-touch-callout:default]"
          />
        )}
        {file && canShareFile(file) && (
          <Button size="cta" onClick={() => void openShareSheet(file)}>
            저장 · 공유 창 열기
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
}
