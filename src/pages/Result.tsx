import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import heroImage from "@/assets/images/hero.jpg";
import { MACRO_INFO } from "@/components/app/macro-info";
import { MacroSplitBar } from "@/components/app/MacroSplitBar";
import { Panel } from "@/components/app/Panel";
import { Pill, PillButton, PillLink } from "@/components/app/Pill";
import { Screen } from "@/components/app/Screen";
import { Button } from "@/components/ui/button";
import {
  ACTIVITY_PROFILES,
  GOAL_PROFILES,
  MEALS_PER_DAY,
} from "@/config/nutrition";
import { STORE } from "@/config/store";
import {
  BOWL_SECTIONS,
  bowlItems,
  bowlName,
  EMPTY_BOWL,
  sumBowl,
} from "@/features/bowl/bowl";
import { fitLabel, recommendBowl } from "@/features/bowl/recommend";
import { SaveImageDialog } from "@/features/share/SaveImageDialog";
import { shareLink } from "@/features/share/share";
import { useCardImage } from "@/features/share/useCardImage";
import { cn } from "@/lib/utils";
import { usePlan } from "@/state/plan-context";
import type { UserProfile } from "@/types/nutrition";
import { getBmiStatus } from "@/utils/calculator";
import { createPlan } from "@/utils/plan";

const BMI_RANGES = ["저체중", "정상", "과체중", "비만"] as const;

export default function Result({ profile }: { readonly profile: UserProfile }) {
  const navigate = useNavigate();
  const { setBowl } = usePlan();
  const plan = useMemo(() => createPlan(profile), [profile]);
  const recommended = useMemo(() => recommendBowl(plan.meal), [plan.meal]);

  const { meal } = plan;
  const goal = GOAL_PROFILES[profile.goal];
  const total = sumBowl(recommended);
  const bmiStatus = getBmiStatus(plan.bmi);
  const ingredients = BOWL_SECTIONS.flatMap(({ key }) =>
    bowlItems(recommended, key)
  ).map(({ name }) => name);
  const cardImage = useCardImage({
    badge: `${goal.label} 맞춤 영양 설계`,
    caloriesLabel: "한 끼 권장 칼로리",
    macros: meal,
    menuLabel: "추천 메뉴",
    menuName: bowlName(recommended),
    ingredients,
  });

  return (
    <Screen>
      <header className="flex items-center justify-between px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-2">
        <h1 className="text-lg font-bold">내 영양 설계</h1>
        <button
          type="button"
          onClick={() => void shareLink()}
          className="flex min-h-11 items-center gap-1 text-sm font-medium text-muted-foreground"
        >
          공유 <ArrowUpRight className="size-4" aria-hidden />
        </button>
      </header>
      <div className="flex flex-col gap-4 px-5 pt-1 pb-8">
        <Panel tone="ink" className="gap-1.5 p-6">
          <Pill tone="lime" className="mb-1">
            {goal.label} · {ACTIVITY_PROFILES[profile.activityLevel].label}
          </Pill>
          <h2 className="text-sm font-medium text-ink-muted">한 끼 권장 칼로리</h2>
          <p className="flex items-baseline gap-1.5 leading-[1.4] font-bold">
            <span className="text-[52px]">{meal.calories.toLocaleString()}</span>
            <span className="text-xl text-lime">kcal</span>
          </p>
          <p className="text-[13px] text-ink-muted">
            하루 {MEALS_PER_DAY}끼 기준 · 1일 목표{" "}
            {plan.dailyCalories.toLocaleString()}kcal
          </p>
        </Panel>

        <Panel className="gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold">한 끼 탄단지</h2>
            <span className="text-xs text-muted-foreground">그램 기준</span>
          </div>
          <MacroSplitBar macros={meal} />
          <dl className="grid grid-cols-3 gap-2">
            {MACRO_INFO.map(({ key, label, color }) => (
              <div key={key} className="flex flex-col gap-0.5">
                <dt className="flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground">
                  <span aria-hidden className={cn("size-2 rounded-full", color)} />
                  {label}
                </dt>
                <dd className="text-2xl leading-[1.4] font-bold">{meal[key]}g</dd>
                <dd className="text-xs text-muted-foreground">
                  {Math.round(goal.macros[key] * 100)}%
                </dd>
              </div>
            ))}
          </dl>
        </Panel>

        <Panel className="gap-3">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              BMI
              <span className="text-2xl leading-[1.4] font-bold text-ink">
                {plan.bmi.toFixed(1)}
              </span>
            </h2>
            <Pill tone="soft">{bmiStatus}</Pill>
          </div>
          <ul aria-hidden className="flex gap-[3px]">
            {BMI_RANGES.map((range) => {
              const active =
                range === bmiStatus || (range === "비만" && bmiStatus === "고도비만");
              return (
                <li
                  key={range}
                  className="flex flex-1 flex-col gap-3 text-center text-[11px] text-muted-foreground"
                >
                  <span className={cn("h-2 rounded-full", active ? "bg-ink" : "bg-track")} />
                  {range}
                </li>
              );
            })}
          </ul>
        </Panel>

        <details className="group rounded-2xl border bg-card">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between px-[18px] text-sm font-medium [&::-webkit-details-marker]:hidden">
            기초대사량 · 유지 칼로리 자세히 보기
            <ChevronDown
              className="size-4 text-muted-foreground transition-transform group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <dl className="flex flex-col gap-2 px-[18px] pb-[18px] text-sm">
            {[
              ["기초대사량", plan.bmr],
              ["유지 칼로리", plan.maintenanceCalories],
              ["1일 목표 칼로리", plan.dailyCalories],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="font-bold">
                  {Math.round(Number(value)).toLocaleString()}kcal
                </dd>
              </div>
            ))}
          </dl>
        </details>

        <div className="flex flex-col gap-1 pt-3">
          <h2 className="text-[19px] font-bold">이 목표엔 이 포케를 추천해요</h2>
          <p className="text-[13px] text-muted-foreground">
            내 한 끼 탄단지에 가장 가까운 조합
          </p>
        </div>
        <Panel className="overflow-hidden p-0">
          <img src={heroImage} alt="" className="h-[170px] w-full object-cover" />
          <div className="flex flex-col gap-2 p-4">
            <Pill tone="lime">{fitLabel(total, meal)}</Pill>
            <h3 className="text-lg leading-[1.4] font-bold">{bowlName(recommended)}</h3>
            <p className="text-[13px] text-muted-foreground">
              {ingredients.join(" · ")}
            </p>
            <div className="flex flex-wrap gap-1.5">
              <Pill>{Math.round(total.calories)}kcal</Pill>
              {MACRO_INFO.map(({ key, short }) => (
                <Pill key={key}>
                  {short} {Math.round(total[key])}g
                </Pill>
              ))}
            </div>
          </div>
        </Panel>

        <div className="flex flex-col gap-2.5">
          <Button
            size="cta"
            onClick={() => {
              setBowl(recommended);
              navigate("/bowl");
            }}
          >
            이대로 담기
          </Button>
          <Button
            size="cta"
            variant="outline"
            onClick={() => {
              setBowl(EMPTY_BOWL);
              navigate("/build");
            }}
          >
            재료 직접 골라서 만들기
          </Button>
        </div>

        <Panel tone="lime" className="gap-1.5">
          <h2 className="font-bold">내 결과 카드 저장하기</h2>
          <p className="text-[13px] text-muted-foreground">
            인스타 스토리에 공유하고 친구 목표도 계산해보세요
          </p>
          <div className="flex gap-2 pt-1">
            <PillButton tone="white" onClick={() => void cardImage.save()}>
              이미지 저장
            </PillButton>
            <PillButton tone="ink" onClick={() => void cardImage.share()}>
              스토리 공유
            </PillButton>
          </div>
        </Panel>

        <Panel className="gap-3">
          {STORE.photo && (
            <img
              src={STORE.photo}
              alt={`${STORE.name} 매장`}
              loading="lazy"
              className="aspect-[3/2] w-full rounded-xl object-cover"
            />
          )}
          <h2 className="font-bold">{STORE.name}</h2>
          <p className="text-[13px] leading-[1.6] text-muted-foreground">
            {STORE.address}
            <br />
            {STORE.hours}
          </p>
          <div className="flex flex-wrap gap-2">
            <PillLink href={STORE.links.naverMap}>네이버 지도</PillLink>
            <PillLink href={STORE.links.googleMap}>구글 지도</PillLink>
            <PillLink href={STORE.links.delivery}>배달 주문</PillLink>
            <PillLink href={STORE.links.instagram}>인스타그램</PillLink>
          </div>
        </Panel>

        <p className="text-[11px] leading-[1.4] text-muted-foreground">
          표시된 수치는 일반적인 계산 공식에 따른 참고값이며 의료적 조언을 대신하지
          않아요.
        </p>
      </div>
      <SaveImageDialog file={cardImage.preview} onClose={cardImage.closePreview} />
    </Screen>
  );
}
