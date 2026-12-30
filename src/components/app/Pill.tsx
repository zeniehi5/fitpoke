import type { ComponentProps } from "react";
import { externalLinkProps } from "@/lib/externalLink";
import { cn } from "@/lib/utils";

const TONES = {
  lime: "bg-lime text-ink",
  soft: "bg-lime-soft text-ink",
  neutral: "bg-track text-ink",
  white: "bg-card text-ink",
  ink: "bg-ink text-white",
} as const;

type Tone = keyof typeof TONES;

export function Pill({
  tone = "neutral",
  className,
  ...props
}: ComponentProps<"span"> & { readonly tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full px-2.5 py-1 text-xs leading-[1.4] font-bold",
        TONES[tone],
        className
      )}
      {...props}
    />
  );
}

const ACTION =
  "inline-flex min-h-9 items-center rounded-full px-3.5 text-[13px] font-bold";

export function PillButton({
  tone = "neutral",
  className,
  ...props
}: ComponentProps<"button"> & { readonly tone?: Tone }) {
  return (
    <button
      type="button"
      className={cn(ACTION, TONES[tone], className)}
      {...props}
    />
  );
}

interface PillLinkProps {
  readonly href: string | null;
  readonly children: string;
}

/** 주소가 아직 없으면 눌리지 않는 상태로 보여준다. */
export function PillLink({ href, children }: PillLinkProps) {
  if (!href) {
    return (
      <span
        aria-disabled="true"
        title="준비 중이에요"
        className={cn(ACTION, TONES.neutral, "text-muted-foreground opacity-60")}
      >
        {children}
      </span>
    );
  }
  return (
    <a {...externalLinkProps(href)} className={cn(ACTION, TONES.neutral)}>
      {children}
    </a>
  );
}
