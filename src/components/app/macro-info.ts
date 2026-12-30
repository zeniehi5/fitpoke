import type { Macros } from "@/types/nutrition";

export type MacroKey = Exclude<keyof Macros, "calories">;

interface MacroInfo {
  readonly key: MacroKey;
  readonly label: string;
  readonly kcalPerGram: number;
  readonly color: string;
}

export const MACRO_INFO: readonly MacroInfo[] = [
  { key: "carbs", label: "탄수화물", kcalPerGram: 4, color: "bg-lime" },
  { key: "protein", label: "단백질", kcalPerGram: 4, color: "bg-sky" },
  { key: "fat", label: "지방", kcalPerGram: 9, color: "bg-pink" },
];
