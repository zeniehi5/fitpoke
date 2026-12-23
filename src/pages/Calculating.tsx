import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Salad } from "lucide-react";
import { Screen } from "@/components/app/Screen";
import { GOAL_PROFILES } from "@/config/nutrition";
import type { UserProfile } from "@/types/nutrition";

const DELAY_MS = 1200;

export default function Calculating({ profile }: { readonly profile: UserProfile }) {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(
      () => navigate("/result", { replace: true }),
      DELAY_MS
    );
    return () => window.clearTimeout(timer);
  }, [navigate]);

  return (
    <Screen className="items-center justify-center gap-5 px-5 text-center">
      <div className="flex size-[140px] items-center justify-center rounded-full bg-lime motion-safe:animate-pulse">
        <Salad className="size-14" strokeWidth={1.5} aria-hidden />
      </div>
      <h1 role="status" className="text-xl leading-[1.4] font-bold">
        {GOAL_PROFILES[profile.goal].label} 목표에 맞춰
        <br />한 끼 영양을 계산하고 있어요
      </h1>
      <p className="text-sm text-muted-foreground">잠시만요, 거의 다 됐어요</p>
    </Screen>
  );
}
