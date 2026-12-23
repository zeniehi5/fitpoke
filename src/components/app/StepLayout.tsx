import type { ReactNode } from "react";
import { BackButton, Screen } from "./Screen";

const TOTAL_STEPS = 3;

interface StepLayoutProps {
  readonly step: 1 | 2 | 3;
  readonly title: string;
  readonly description?: string;
  readonly onBack: () => void;
  readonly children: ReactNode;
}

export function StepLayout({
  step,
  title,
  description,
  onBack,
  children,
}: StepLayoutProps) {
  return (
    <Screen>
      <header className="px-5 pt-[max(1.25rem,env(safe-area-inset-top))]">
        <div className="flex items-center justify-between pb-2">
          <BackButton onClick={onBack} />
          <span className="text-[13px] font-medium text-muted-foreground">
            {step} / {TOTAL_STEPS}
          </span>
        </div>
        <div
          role="progressbar"
          aria-label="입력 단계"
          aria-valuemin={0}
          aria-valuemax={TOTAL_STEPS}
          aria-valuenow={step}
          className="h-1.5 overflow-hidden rounded-full bg-track"
        >
          <div
            className="h-full rounded-full bg-ink transition-[width]"
            style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
          />
        </div>
      </header>
      <div className="flex flex-col gap-2 px-5 pt-8 pb-7">
        <h1 className="text-2xl leading-[1.35] font-bold">{title}</h1>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {children}
    </Screen>
  );
}
