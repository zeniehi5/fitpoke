import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { PillButton } from "@/components/app/Pill";
import { Panel } from "@/components/app/Panel";
import { PokePhoto } from "@/components/app/PokePhoto";
import { BackHeader, BottomBar, Screen } from "@/components/app/Screen";
import { Button } from "@/components/ui/button";
import { GOAL_PROFILES } from "@/config/nutrition";
import { POKES } from "@/data/menu";
import {
  bowlName,
  bowlSummary,
  countExtras,
  EXTRA_STEPS,
  missingStep,
  REQUIRED_STEPS,
  toggleItem,
  TOPPING_STEP,
} from "@/features/bowl/bowl";
import { RECOMMENDATIONS } from "@/features/bowl/recommend";
import { cn } from "@/lib/utils";
import { usePlan } from "@/state/plan-context";
import type { UserProfile } from "@/types/nutrition";

type Step = (typeof REQUIRED_STEPS)[number];

export default function BowlBuilder({ profile }: { readonly profile: UserProfile }) {
  const navigate = useNavigate();
  const { bowl, setBowl } = usePlan();
  const extras = countExtras(bowl);
  const [extrasOpen, setExtrasOpen] = useState(extras > 0);
  const missing = missingStep(bowl);
  const recommended = RECOMMENDATIONS[profile.goal];
  const hasPoke = bowl.poke.length > 0;
  const optionsRef = useRef<HTMLDivElement>(null);
  const hadPoke = useRef(hasPoke);

  // 포케를 처음 고르면 새로 나타난 베이스로 내려간다.
  useEffect(() => {
    if (hasPoke && !hadPoke.current) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      optionsRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
    hadPoke.current = hasPoke;
  }, [hasPoke]);

  const renderStep = (step: Step) => {
    const removing = step.key === TOPPING_STEP.key;
    return (
      <section
        key={step.key}
        aria-labelledby={`step-${step.key}`}
        className="flex flex-col gap-2.5"
      >
        <div className="flex items-baseline gap-2">
          <h2 id={`step-${step.key}`} className="text-[17px] font-bold">
            {step.title}
          </h2>
          <span className="text-xs text-muted-foreground">{step.hint}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {step.items.map(({ id, name }) => {
            const picked = bowl[step.key].includes(id);
            return (
              <button
                key={id}
                type="button"
                aria-pressed={picked}
                aria-label={removing ? `${name} 빼기` : undefined}
                onClick={() => setBowl(toggleItem(bowl, step, id))}
                className={cn(
                  "min-h-11 rounded-full border px-4 text-[15px] font-medium",
                  removing
                    ? picked
                      ? "border-dashed border-control text-muted-foreground line-through"
                      : "border-lime bg-lime"
                    : picked
                      ? "border-ink bg-ink font-bold text-white"
                      : "bg-card",
                )}
              >
                {name}
              </button>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <Screen>
      <BackHeader title="포케 만들기" onBack={() => navigate("/result")} />
      <div className="flex flex-col gap-7 px-5 pt-2 pb-6">
        <Panel tone="lime" className="flex-row items-center gap-3 p-3">
          <PokePhoto id={recommended.poke[0]} className="w-16 shrink-0" />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-xs text-muted-foreground">
              {GOAL_PROFILES[profile.goal].label} 추천
            </span>
            <h2 className="font-bold">{bowlName(recommended)}</h2>
            <span className="text-xs">{bowlSummary(recommended)}</span>
          </div>
          <PillButton
            tone="ink"
            className="min-h-11"
            onClick={() => setBowl(recommended)}
          >
            담기
          </PillButton>
        </Panel>
        <section aria-labelledby="step-poke" className="flex flex-col gap-3">
          <h2 id="step-poke" className="text-[17px] font-bold">
            포케를 골라주세요
          </h2>
          <div className="grid grid-cols-3 gap-x-3 gap-y-4">
            {POKES.map(({ id, name }) => {
              const picked = bowl.poke.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={picked}
                  onClick={() => setBowl({ ...bowl, poke: [id] })}
                  className="flex flex-col items-center gap-2"
                >
                  <PokePhoto
                    id={id}
                    className={cn(
                      "w-full",
                      picked && "ring-[3px] ring-ink ring-offset-2 ring-offset-canvas",
                    )}
                  />
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-sm font-medium",
                      picked && "bg-ink font-bold text-white",
                    )}
                  >
                    {name}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
        {hasPoke && (
          <div ref={optionsRef} className="flex scroll-mt-4 flex-col gap-7">
            {REQUIRED_STEPS.slice(1).map(renderStep)}
            {renderStep(TOPPING_STEP)}
            <div className="flex flex-col rounded-2xl border bg-card">
              <button
                type="button"
                aria-expanded={extrasOpen}
                aria-controls="extras"
                onClick={() => setExtrasOpen((open) => !open)}
                className="flex min-h-14 items-center justify-between px-[18px] text-[15px] font-bold"
              >
                {extras > 0 ? `더 추가하기 · ${extras}개` : "더 추가하기"}
                <ChevronDown
                  className={cn(
                    "size-5 transition-transform",
                    extrasOpen && "rotate-180",
                  )}
                  aria-hidden
                />
              </button>
              <div id="extras" hidden={!extrasOpen}>
                <div className="flex flex-col gap-6 px-[18px] pt-1 pb-5">
                  {EXTRA_STEPS.map(renderStep)}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <BottomBar>
        <Button size="cta" disabled={Boolean(missing)} onClick={() => navigate("/bowl")}>
          {missing ? `${missing.title}를 골라주세요` : "완성하기"}
        </Button>
      </BottomBar>
    </Screen>
  );
}
