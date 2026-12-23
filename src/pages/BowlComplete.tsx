import { Navigate, useNavigate } from "react-router-dom";
import { Store } from "lucide-react";
import { MacroGauges } from "@/components/app/MacroGauges";
import { Panel } from "@/components/app/Panel";
import { Pill, PillButton, PillLink } from "@/components/app/Pill";
import { BackHeader, BottomBar, Screen } from "@/components/app/Screen";
import { Button } from "@/components/ui/button";
import { GOAL_PROFILES } from "@/config/nutrition";
import { STORE } from "@/config/store";
import {
  BOWL_SECTIONS,
  bowlItems,
  bowlName,
  isBowlReady,
  sumBowl,
  toggleItem,
} from "@/features/bowl/bowl";
import { getBowlTip } from "@/features/bowl/recommend";
import { SaveImageDialog } from "@/features/share/SaveImageDialog";
import { useCardImage } from "@/features/share/useCardImage";
import { usePlan } from "@/state/plan-context";
import type { UserProfile } from "@/types/nutrition";
import { createPlan } from "@/utils/plan";

export default function BowlComplete({ profile }: { readonly profile: UserProfile }) {
  const navigate = useNavigate();
  const { bowl, setBowl } = usePlan();

  const total = sumBowl(bowl);
  const badge = `${GOAL_PROFILES[profile.goal].label} 맞춤 포케`;
  const cardImage = useCardImage({
    badge,
    caloriesLabel: "이 포케의 칼로리",
    macros: total,
    menuLabel: "내가 만든 포케",
    menuName: bowlName(bowl),
    ingredients: BOWL_SECTIONS.flatMap(({ key }) => bowlItems(bowl, key)).map(
      ({ name }) => name
    ),
  });

  if (!isBowlReady(bowl)) return <Navigate to="/result" replace />;

  const { meal } = createPlan(profile);
  const { title, description, add } = getBowlTip(bowl, meal);
  const ingredients = BOWL_SECTIONS.map(({ key, shortTitle }) => ({
    key,
    shortTitle,
    names: bowlItems(bowl, key)
      .map(({ name }) => name)
      .join(" · "),
  })).filter(({ names }) => names);

  return (
    <Screen>
      <BackHeader title="내 포케 완성" onBack={() => navigate(-1)} />
      <div className="flex flex-col gap-4 px-5 pt-1 pb-6">
        <Panel tone="ink" className="gap-2.5 p-[22px]">
          <Pill tone="lime">{badge}</Pill>
          <p className="flex items-baseline gap-1.5 leading-[1.4]">
            <span className="text-[44px] font-bold">{Math.round(total.calories)}</span>
            <span className="font-medium text-ink-muted">/ {meal.calories}kcal</span>
          </p>
          <MacroGauges total={total} goals={meal} />
        </Panel>

        <Panel tone="lime" className="gap-1 p-4" aria-live="polite">
          <h2 className="text-[15px] font-bold">{title}</h2>
          <p className="text-[13px] text-muted-foreground">{description}</p>
          {add && (
            <PillButton
              tone="ink"
              className="mt-2 w-fit"
              onClick={() => setBowl(toggleItem(bowl, add.section, add.item.id))}
            >
              + {add.item.name} 추가
            </PillButton>
          )}
        </Panel>

        <Panel className="gap-3">
          <h2 className="font-bold">내가 고른 재료</h2>
          <dl className="flex flex-col gap-3">
            {ingredients.map(({ key, shortTitle, names }) => (
              <div key={key} className="flex gap-3">
                <dt className="w-11 shrink-0 text-[13px] leading-5 font-medium text-muted-foreground">
                  {shortTitle}
                </dt>
                <dd className="text-sm font-medium">{names}</dd>
              </div>
            ))}
          </dl>
        </Panel>

        <Panel className="gap-2.5">
          <h2 className="font-bold">이렇게 주문하세요</h2>
          <div className="flex items-center gap-2.5">
            <span className="flex size-16 shrink-0 items-center justify-center rounded-lg bg-track">
              <Store className="size-7" strokeWidth={1.5} aria-hidden />
            </span>
            <div className="flex flex-col gap-0.5">
              <h3 className="text-sm font-bold">매장에서</h3>
              <p className="text-[13px] text-muted-foreground">
                이 화면을 카운터에 보여주면 그대로 만들어드려요
              </p>
            </div>
          </div>
          <hr />
          <h3 className="text-sm font-bold">배달 · 포장</h3>
          <div className="flex flex-wrap gap-2">
            <PillLink href={STORE.links.delivery}>배달앱 주문</PillLink>
            <PillLink href={STORE.links.naverPickup}>네이버 포장 주문</PillLink>
          </div>
        </Panel>
      </div>
      <BottomBar sticky={false}>
        <Button
          size="cta"
          onClick={() => void cardImage.save()}
        >
          이미지로 저장하기
        </Button>
        <Button size="cta" variant="outline" onClick={() => navigate("/build")}>
          재료 다시 고르기
        </Button>
      </BottomBar>
      <SaveImageDialog file={cardImage.preview} onClose={cardImage.closePreview} />
    </Screen>
  );
}
