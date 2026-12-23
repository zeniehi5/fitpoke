import type { Macros } from "@/features/bowl/bowl";
import { cn } from "@/lib/utils";
import { MACRO_INFO } from "./macro-info";

/** 탄단지가 차지하는 칼로리 비율 막대 */
export function MacroSplitBar({
  macros,
  className,
}: {
  readonly macros: Macros;
  readonly className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn("flex h-3.5 gap-0.5 overflow-hidden rounded-full", className)}
    >
      {MACRO_INFO.map(({ key, kcalPerGram, color }) => (
        <div
          key={key}
          className={color}
          style={{ flexGrow: macros[key] * kcalPerGram, flexBasis: 0 }}
        />
      ))}
    </div>
  );
}
