import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Choice<T extends string> {
  readonly value: T;
  readonly label: string;
  readonly description: string;
  readonly icon: LucideIcon;
}

interface ChoiceGroupProps<T extends string> {
  readonly name: string;
  readonly legend: string;
  readonly choices: readonly Choice<T>[];
  readonly value: T | undefined;
  readonly onChange: (value: T) => void;
  readonly dense?: boolean;
}

export function ChoiceGroup<T extends string>({
  name,
  legend,
  choices,
  value,
  onChange,
  dense = false,
}: ChoiceGroupProps<T>) {
  return (
    <fieldset className={cn("flex flex-col px-5 pb-6", dense ? "gap-2" : "gap-3")}>
      <legend className="sr-only">{legend}</legend>
      {choices.map(({ value: choice, label, description, icon: Icon }) => {
        const selected = choice === value;
        return (
          <label
            key={choice}
            className={cn(
              "flex cursor-pointer items-center gap-3.5 rounded-2xl border bg-card px-[18px] ring-ink has-focus-visible:ring-2 has-focus-visible:ring-offset-2",
              dense ? "py-3" : "py-4",
              selected && "border-ink bg-lime-soft shadow-[inset_0_0_0_1px_var(--ink)]"
            )}
          >
            <input
              type="radio"
              name={name}
              value={choice}
              checked={selected}
              onChange={() => onChange(choice)}
              className="sr-only"
            />
            <span
              className={cn(
                "flex size-11 shrink-0 items-center justify-center rounded-full",
                selected ? "bg-lime" : "bg-track"
              )}
            >
              <Icon className="size-5" aria-hidden />
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-[17px] leading-[1.4] font-bold">{label}</span>
              <span className="text-[13px] leading-[1.4] text-muted-foreground">
                {description}
              </span>
            </span>
            <span
              aria-hidden
              className={cn(
                "size-[22px] shrink-0 rounded-full border-2",
                selected ? "border-ink bg-ink" : "border-control bg-card"
              )}
            />
          </label>
        );
      })}
    </fieldset>
  );
}
