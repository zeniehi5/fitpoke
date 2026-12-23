import { useCallback, useMemo, useState, type ReactNode } from "react";
import { EMPTY_BOWL, type Bowl } from "@/features/bowl/bowl";
import type { UserProfile } from "@/types/nutrition";
import { PlanContext } from "./plan-context";

export function PlanProvider({ children }: { readonly children: ReactNode }) {
  const [draft, setDraft] = useState<Partial<UserProfile>>({});
  const [bowl, setBowl] = useState<Bowl>(EMPTY_BOWL);

  const updateDraft = useCallback((values: Partial<UserProfile>) => {
    setDraft((current) => ({ ...current, ...values }));
  }, []);

  const value = useMemo(
    () => ({ draft, bowl, updateDraft, setBowl }),
    [draft, bowl, updateDraft]
  );

  return <PlanContext value={value}>{children}</PlanContext>;
}
