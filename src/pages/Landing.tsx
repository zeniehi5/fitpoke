import { Link } from "react-router-dom";
import heroImage from "@/assets/images/hero.jpg";
import logo from "@/assets/logo/logo_fitpoke.png";
import { MACRO_INFO } from "@/components/app/macro-info";
import { MacroSplitBar } from "@/components/app/MacroSplitBar";
import { Panel } from "@/components/app/Panel";
import { Pill } from "@/components/app/Pill";
import { BottomBar, Screen } from "@/components/app/Screen";
import { Button } from "@/components/ui/button";
import { GOAL_PROFILES } from "@/config/nutrition";
import type { UserProfile } from "@/types/nutrition";
import { createPlan } from "@/utils/plan";

const SAMPLE: UserProfile = {
  gender: "female",
  age: 28,
  height: 165,
  weight: 55,
  goal: "lean-massup",
  activityLevel: "moderate",
};
const SAMPLE_MEAL = createPlan(SAMPLE).meal;

export default function Landing() {
  return (
    <Screen>
      {/* 사진이 남는 높이만 차지해서, 주소창이 있는 브라우저에서도 카드가 버튼에 가리지 않는다. */}
      <img
        src={heroImage}
        alt="여러 가지 재료를 담은 피트포케 볼"
        className="max-h-[330px] min-h-[100px] w-full flex-[1_1_0] object-cover"
      />
      <div className="flex shrink-0 flex-col gap-4 px-5 pt-7 pb-6">
        {/* 로고 파일의 왼쪽 투명 여백만큼 당겨 제목과 왼쪽 선을 맞춘다. */}
        <img
          src={logo}
          alt="피트포케"
          width={126}
          height={50}
          className="-ml-5 h-[50px] w-[126px] object-contain"
        />
        <h1 className="text-3xl leading-[1.3] font-bold">
          내 목표에 맞춘
          <br />
          포케 한 그릇
        </h1>
        <p className="text-[15px] leading-[1.4] text-muted-foreground">
          30초면 내 몸에 맞는 칼로리와 탄단지를 알려드리고, 딱 맞는 피트포케
          메뉴까지 추천해드려요.
        </p>
        <Panel className="gap-3 p-4" aria-label="결과 미리보기">
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <Pill tone="lime" className="px-2 py-0.5 text-[11px]">
                결과 미리보기
              </Pill>
              <span className="text-xs font-medium text-muted-foreground">
                {GOAL_PROFILES[SAMPLE.goal].label} · 여성 {SAMPLE.age}세
              </span>
            </div>
            <p className="flex shrink-0 items-baseline gap-1">
              <span className="text-xl font-bold">{SAMPLE_MEAL.calories}</span>
              <span className="text-[11px] font-medium text-muted-foreground">
                kcal / 한 끼
              </span>
            </p>
          </div>
          <MacroSplitBar macros={SAMPLE_MEAL} className="h-2.5" />
          <dl className="grid grid-cols-3 gap-2">
            {MACRO_INFO.map(({ key, label, color }) => (
              <div key={key} className="flex items-center gap-1.5">
                <span aria-hidden className={`size-[7px] rounded-full ${color}`} />
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="text-[13px] font-bold">{SAMPLE_MEAL[key]}g</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </div>
      <BottomBar>
        <Button asChild size="cta">
          <Link to="/start/goal">30초 만에 내 영양 설계 받기</Link>
        </Button>
      </BottomBar>
    </Screen>
  );
}
