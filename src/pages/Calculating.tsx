import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import symbol from "@/assets/logo/symbol.svg";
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
    <Screen className="items-center justify-center gap-8 bg-green px-5 text-center text-white">
      <img src={symbol} alt="" width={150} className="motion-safe:animate-pulse" />
      <h1 role="status" className="text-xl leading-[1.4] font-bold">
        {GOAL_PROFILES[profile.goal].label} 목표에 맞춰
        <br />한 끼 영양을 계산하고 있어요
      </h1>
    </Screen>
  );
}
