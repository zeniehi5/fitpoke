import type { Macros } from "@/features/bowl/bowl";
import { cn } from "@/lib/utils";
import { MACRO_INFO } from "./macro-info";

interface MacroGaugesProps {
  readonly total: Macros;
  readonly goals: Macros;
  readonly compact?: boolean;
}

/** 어두운 카드 위에 놓는 목표 대비 게이지 */
export function MacroGauges({ total, goals, compact = false }: MacroGaugesProps) {
  return (
    <div className="flex flex-col gap-2.5">
      {MACRO_INFO.map(({ key, label, short, colorOnInk }) => {
        const value = Math.round(total[key]);
        const goal = goals[key];
        const percent = goal > 0 ? Math.min((total[key] / goal) * 100, 100) : 0;
        return (
          <div key={key} className="flex items-center gap-2.5 text-xs leading-[1.4]">
            <span className={cn("font-medium", compact ? "w-3.5 font-bold" : "w-12")}>
              {compact ? short : label}
            </span>
            <div
              role="progressbar"
              aria-label={label}
              aria-valuemin={0}
              aria-valuemax={goal}
              aria-valuenow={Math.min(value, goal)}
              aria-valuetext={`목표 ${goal}g 중 ${value}g`}
              className="h-2 flex-1 overflow-hidden rounded-full bg-ink-track"
            >
              <div
                className={cn("h-full rounded-full transition-[width] duration-300", colorOnInk)}
                style={{ width: `${percent}%` }}
              />
            </div>
            <span className="min-w-14 text-right font-medium text-ink-muted tabular-nums">
              {value}/{goal}g
            </span>
          </div>
        );
      })}
    </div>
  );
}
