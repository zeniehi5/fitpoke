import { useNavigate } from "react-router-dom";
import { BicepsFlexed, Dumbbell, Flame } from "lucide-react";
import { ChoiceGroup, type Choice } from "@/components/app/ChoiceGroup";
import { BottomBar } from "@/components/app/Screen";
import { StepLayout } from "@/components/app/StepLayout";
import { Button } from "@/components/ui/button";
import { GOAL_PROFILES } from "@/config/nutrition";
import { usePlan } from "@/state/plan-context";
import type { Goal } from "@/utils/calculator";

const CHOICES: readonly Choice<Goal>[] = [
  { value: "fat-loss", icon: Flame, ...GOAL_PROFILES["fat-loss"] },
  { value: "lean-massup", icon: Dumbbell, ...GOAL_PROFILES["lean-massup"] },
  { value: "bulkup", icon: BicepsFlexed, ...GOAL_PROFILES.bulkup },
];

export default function GoalStep() {
  const navigate = useNavigate();
  const { draft, updateDraft } = usePlan();

  return (
    <StepLayout
      step={1}
      title="어떤 목표를 갖고 계세요?"
      description="목표에 따라 칼로리와 탄단지 비율이 달라져요"
      onBack={() => navigate("/")}
    >
      <ChoiceGroup
        name="goal"
        legend="식단 목표"
        choices={CHOICES}
        value={draft.goal}
        onChange={(goal) => updateDraft({ goal })}
      />
      <BottomBar>
        <Button
          size="cta"
          disabled={!draft.goal}
          onClick={() => navigate("/start/body")}
        >
          다음
        </Button>
      </BottomBar>
    </StepLayout>
  );
}
