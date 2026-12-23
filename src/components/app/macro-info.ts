import type { Macros } from "@/features/bowl/bowl";

export type MacroKey = Exclude<keyof Macros, "calories">;

interface MacroInfo {
  readonly key: MacroKey;
  readonly label: string;
  readonly short: string;
  readonly kcalPerGram: number;
  /** 밝은 배경에서 쓰는 색 */
  readonly color: string;
  /** 어두운 배경에서 쓰는 색 */
  readonly colorOnInk: string;
}

export const MACRO_INFO: readonly MacroInfo[] = [
  { key: "carbs", label: "탄수화물", short: "탄", kcalPerGram: 4, color: "bg-lime", colorOnInk: "bg-lime" },
  { key: "protein", label: "단백질", short: "단", kcalPerGram: 4, color: "bg-ink", colorOnInk: "bg-white" },
  { key: "fat", label: "지방", short: "지", kcalPerGram: 9, color: "bg-fat", colorOnInk: "bg-fat" },
];
