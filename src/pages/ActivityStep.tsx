import { Navigate, useNavigate } from "react-router-dom";
import { Armchair, Bike, Footprints, Mountain, PersonStanding } from "lucide-react";
import { ChoiceGroup, type Choice } from "@/components/app/ChoiceGroup";
import { BottomBar } from "@/components/app/Screen";
import { StepLayout } from "@/components/app/StepLayout";
import { Button } from "@/components/ui/button";
import { ACTIVITY_PROFILES } from "@/config/nutrition";
import { EMPTY_BOWL } from "@/features/bowl/bowl";
import { usePlan } from "@/state/plan-context";
import type { ActivityLevel } from "@/utils/calculator";

const CHOICES: readonly Choice<ActivityLevel>[] = [
  { value: "sedentary", icon: Armchair, ...ACTIVITY_PROFILES.sedentary },
  { value: "light", icon: PersonStanding, ...ACTIVITY_PROFILES.light },
  { value: "moderate", icon: Footprints, ...ACTIVITY_PROFILES.moderate },
  { value: "active", icon: Bike, ...ACTIVITY_PROFILES.active },
  { value: "very-active", icon: Mountain, ...ACTIVITY_PROFILES["very-active"] },
];

export default function ActivityStep() {
  const navigate = useNavigate();
  const { draft, updateDraft, setBowl } = usePlan();

  if (!draft.goal || !draft.weight) return <Navigate to="/start/goal" replace />;

  return (
    <StepLayout
      step={3}
      title="평소 활동량은 어느 정도인가요?"
      onBack={() => navigate("/start/body")}
    >
      <ChoiceGroup
        name="activity"
        legend="활동량"
        choices={CHOICES}
        value={draft.activityLevel}
        onChange={(activityLevel) => updateDraft({ activityLevel })}
        dense
      />
      <BottomBar>
        <Button
          size="cta"
          disabled={!draft.activityLevel}
          onClick={() => {
            setBowl(EMPTY_BOWL);
            navigate("/calculating");
          }}
        >
          내 한 끼 목표 보기
        </Button>
      </BottomBar>
    </StepLayout>
  );
}
