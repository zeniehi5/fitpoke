import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { MacroSplit } from "@/components/app/MacroSplit";
import { Panel } from "@/components/app/Panel";
import { Pill } from "@/components/app/Pill";
import { BottomBar, Screen } from "@/components/app/Screen";
import { Button } from "@/components/ui/button";
import { BMI_BANDS, GOAL_PROFILES, MUSCLE_NOTE_BMI } from "@/config/nutrition";
import { shareLink } from "@/features/share/share";
import { cn } from "@/lib/utils";
import type { UserProfile } from "@/types/nutrition";
import { getBmiBand } from "@/utils/calculator";
import { createPlan } from "@/utils/plan";

export default function Result({ profile }: { readonly profile: UserProfile }) {
  const plan = useMemo(() => createPlan(profile), [profile]);
  const { meal } = plan;
  const band = getBmiBand(plan.bmi);

  return (
    <Screen>
      <header className="flex items-center justify-between px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-2">
        <h1 className="text-lg font-bold">내 한 끼 목표</h1>
        <button
          type="button"
          onClick={() => void shareLink()}
          className="flex min-h-11 items-center gap-1 text-sm font-medium text-muted-foreground"
        >
          공유 <ArrowUpRight className="size-4" aria-hidden />
        </button>
      </header>
      <div className="flex flex-col gap-3 px-5 pt-1 pb-4">
        <Panel tone="ink" className="gap-3 px-6 py-5">
          <div className="flex flex-col">
            <Pill tone="lime">{GOAL_PROFILES[profile.goal].label}</Pill>
            <p className="flex items-baseline gap-1.5 leading-[1.4] font-bold">
              <span className="text-[60px] tracking-tight">
                {meal.calories.toLocaleString()}
              </span>
              <span className="text-xl text-lime">kcal</span>
            </p>
          </div>
          <MacroSplit macros={meal} />
        </Panel>

        <Panel className="gap-4 p-[18px]">
          <h2 className="flex items-baseline gap-2 font-bold">
            BMI {plan.bmi.toFixed(1)}
            <span className="text-sm font-medium text-muted-foreground">{band.label}</span>
          </h2>
          <ul className="flex gap-[3px]">
            {BMI_BANDS.map(({ label, range }) => {
              const active = label === band.label;
              return (
                <li
                  key={label}
                  aria-current={active || undefined}
                  className={cn(
                    "flex flex-1 flex-col text-center text-xs text-muted-foreground",
                    active && "font-bold text-ink"
                  )}
                >
                  <span
                    aria-hidden
                    className={cn("mb-2 h-2 rounded-full", active ? "bg-ink" : "bg-track")}
                  />
                  {label}
                  <span className="text-[11px] tabular-nums">{range}</span>
                </li>
              );
            })}
          </ul>
          {plan.bmi >= MUSCLE_NOTE_BMI && (
            <p className="rounded-xl bg-lime-soft px-3 py-2.5 text-[13px] leading-[1.5]">
              근육량이 많으면 실제보다 높게 나올 수 있어요
            </p>
          )}
          <dl className="flex border-t pt-4">
            {(
              [
                ["기초대사량", plan.bmr],
                ["유지 칼로리", plan.maintenanceCalories],
                ["하루 목표", plan.dailyCalories],
              ] as const
            ).map(([label, value]) => (
              <div
                key={label}
                className="flex flex-1 flex-col gap-0.5 border-l pl-3 first:border-l-0 first:pl-0"
              >
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="text-[15px] font-bold tabular-nums min-[360px]:text-[17px]">
                  {Math.round(value).toLocaleString()}
                  <span className="ml-0.5 text-[11px] font-medium text-muted-foreground">
                    kcal
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Panel>

        <details className="group">
          <summary className="flex min-h-9 cursor-pointer list-none items-center gap-1 text-[13px] text-muted-foreground [&::-webkit-details-marker]:hidden">
            어떻게 계산했나요?
            <ChevronDown
              className="size-4 transition-transform group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <p className="pt-1 text-xs leading-[1.6] text-muted-foreground">
            BMI 구분은 WHO(세계보건기구) 권장 기준을 사용했어요. 일반적인 계산 공식에 따른 참고값이며
            의료적 조언을 대신하지 않아요.
          </p>
        </details>
      </div>
      <BottomBar>
        <Button asChild size="cta">
          <Link to="/build">포케 직접 만들기</Link>
        </Button>
        <Link
          to="/store"
          className="flex min-h-11 items-center text-sm font-medium text-muted-foreground underline underline-offset-4"
        >
          매장 안내
        </Link>
      </BottomBar>
    </Screen>
  );
}
