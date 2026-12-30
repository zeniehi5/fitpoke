import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const TONES = {
  white: "border bg-card",
  ink: "bg-ink text-white",
  green: "bg-green text-white",
  lime: "border border-lime bg-lime-soft",
} as const;

export function Panel({
  tone = "white",
  className,
  ...props
}: ComponentProps<"section"> & { readonly tone?: keyof typeof TONES }) {
  return (
    <section
      className={cn("flex flex-col rounded-2xl p-5", TONES[tone], className)}
      {...props}
    />
  );
}
