import type { Macros } from "@/types/nutrition";
import { cn } from "@/lib/utils";
import { MACRO_INFO } from "./macro-info";

/** 칼로리 비율만큼 나눈 막대. 이름과 그램 수를 자기 칸 바로 아래에 맞춘다. */
export function MacroSplit({ macros }: { readonly macros: Macros }) {
  return (
    <dl
      className="grid gap-x-1"
      style={{
        gridTemplateColumns: MACRO_INFO.map(
          ({ key, kcalPerGram }) => `minmax(68px, ${Math.max(macros[key] * kcalPerGram, 1)}fr)`
        ).join(" "),
      }}
    >
      {MACRO_INFO.map(({ key, label, color }) => (
        <div key={key} className="group flex flex-col">
          <span
            aria-hidden
            className={cn(
              "mb-3 h-3.5 group-first:rounded-l-full group-last:rounded-r-full",
              color
            )}
          />
          <dt className="text-[13px] font-medium text-ink-muted">{label}</dt>
          <dd className="text-2xl leading-[1.4] font-bold">{macros[key]}g</dd>
        </div>
      ))}
    </dl>
  );
}
