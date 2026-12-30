import { useEffect, useMemo, type ComponentType } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import ActivityStep from "@/pages/ActivityStep";
import BodyStep from "@/pages/BodyStep";
import BowlBuilder from "@/pages/BowlBuilder";
import BowlComplete from "@/pages/BowlComplete";
import Calculating from "@/pages/Calculating";
import CardPage from "@/pages/CardPage";
import GoalStep from "@/pages/GoalStep";
import Landing from "@/pages/Landing";
import Result from "@/pages/Result";
import StoreInfo from "@/pages/StoreInfo";
import { toProfile, usePlan } from "@/state/plan-context";
import { PlanProvider } from "@/state/PlanProvider";
import type { UserProfile } from "@/types/nutrition";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

interface WithProfileProps {
  readonly page: ComponentType<{ readonly profile: UserProfile }>;
}

/** 입력이 끝나지 않았으면(새로고침 포함) 처음 질문으로 보낸다. */
function WithProfile({ page: Page }: WithProfileProps) {
  const { draft } = usePlan();
  const profile = useMemo(() => toProfile(draft), [draft]);
  return profile ? <Page profile={profile} /> : <Navigate to="/start/goal" replace />;
}

export default function App() {
  return (
    <PlanProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/start/goal" element={<GoalStep />} />
          <Route path="/start/body" element={<BodyStep />} />
          <Route path="/start/activity" element={<ActivityStep />} />
          <Route path="/calculating" element={<WithProfile page={Calculating} />} />
          <Route path="/result" element={<WithProfile page={Result} />} />
          <Route path="/store" element={<WithProfile page={StoreInfo} />} />
          <Route path="/build" element={<WithProfile page={BowlBuilder} />} />
          <Route path="/bowl" element={<WithProfile page={BowlComplete} />} />
          <Route path="/card" element={<WithProfile page={CardPage} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-center" />
    </PlanProvider>
  );
}
