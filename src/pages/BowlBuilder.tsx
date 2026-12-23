import { useNavigate } from "react-router-dom";
import { MacroGauges } from "@/components/app/MacroGauges";
import { Panel } from "@/components/app/Panel";
import { BackHeader, BottomBar, Screen } from "@/components/app/Screen";
import { Button } from "@/components/ui/button";
import {
  BOWL_SECTIONS,
  isBowlReady,
  sumBowl,
  toggleItem,
} from "@/features/bowl/bowl";
import { cn } from "@/lib/utils";
import { usePlan } from "@/state/plan-context";
import type { UserProfile } from "@/types/nutrition";
import { createPlan } from "@/utils/plan";

export default function BowlBuilder({ profile }: { readonly profile: UserProfile }) {
  const navigate = useNavigate();
  const { bowl, setBowl } = usePlan();
  const { meal } = createPlan(profile);
  const total = sumBowl(bowl);
  const calories = Math.round(total.calories);
  const ready = isBowlReady(bowl);

  return (
    <Screen>
      <BackHeader title="나만의 포케 만들기" onBack={() => navigate("/result")} />
      <div className="sticky top-0 z-10 bg-canvas px-5 py-3">
        <Panel tone="ink" className="gap-2.5 p-[18px]" aria-label="목표 대비 영양">
          <div className="flex items-center justify-between">
            <h2 className="text-[13px] font-medium text-ink-muted">목표 대비</h2>
            <p className="flex items-baseline gap-1">
              <span className="text-xl font-bold">{calories}</span>
              <span className="text-[13px] font-medium text-ink-muted">
                / {meal.calories}kcal
              </span>
            </p>
          </div>
          <MacroGauges total={total} goals={meal} compact />
        </Panel>
      </div>
      <div className="flex flex-col gap-[22px] px-5 pt-2 pb-6">
        {BOWL_SECTIONS.map(({ key, title, hint, items }) => (
          <section key={key} aria-labelledby={`section-${key}`} className="flex flex-col gap-2.5">
            <div className="flex items-center gap-2">
              <h2 id={`section-${key}`} className="font-bold">
                {title}
              </h2>
              <span className="text-xs text-muted-foreground">{hint}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {items.map(({ id, name }) => {
                const selected = bowl[key].includes(id);
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setBowl(toggleItem(bowl, key, id))}
                    className={cn(
                      "min-h-10 rounded-full border px-3.5 text-sm font-medium",
                      selected ? "border-ink bg-ink font-bold text-white" : "bg-card"
                    )}
                  >
                    {name}
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
      <BottomBar>
        <Button size="cta" disabled={!ready} onClick={() => navigate("/bowl")}>
          {ready ? `담기 완료 · ${calories}kcal` : "베이스와 메인을 골라주세요"}
        </Button>
      </BottomBar>
    </Screen>
  );
}
