import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface ScreenProps {
  readonly children: ReactNode;
  readonly className?: string;
}

/** 모바일 폭으로 고정된 화면 틀 */
export function Screen({ children, className }: ScreenProps) {
  return (
    <main
      className={cn(
        "mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-canvas",
        className
      )}
    >
      {children}
    </main>
  );
}

export function BackButton({ onClick }: { readonly onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label="뒤로 가기"
      onClick={onClick}
      className="-ml-2.5 flex size-11 items-center justify-center rounded-full"
    >
      <ArrowLeft className="size-6" />
    </button>
  );
}

interface BackHeaderProps {
  readonly title: string;
  readonly onBack: () => void;
}

export function BackHeader({ title, onBack }: BackHeaderProps) {
  return (
    <header className="flex items-center gap-1 px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-2">
      <BackButton onClick={onBack} />
      <h1 className="text-lg font-bold">{title}</h1>
    </header>
  );
}

interface BottomBarProps {
  readonly children: ReactNode;
  /** false 면 화면에 고정하지 않고 내용 끝에 둔다. */
  readonly sticky?: boolean;
  readonly className?: string;
}

/** 화면 아래 버튼 영역. 보조 버튼은 주 버튼 왼쪽에 나란히 두어 높이를 한 줄로 유지한다. */
export function BottomBar({ children, sticky = true, className }: BottomBarProps) {
  return (
    <div
      className={cn(
        "mt-auto flex items-center gap-2 bg-canvas px-5 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]",
        sticky && "sticky bottom-0 z-10",
        className
      )}
    >
      {children}
    </div>
  );
}
