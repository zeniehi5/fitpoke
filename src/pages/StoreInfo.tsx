import { useNavigate } from "react-router-dom";
import { BackHeader, Screen } from "@/components/app/Screen";
import { StorePanel } from "@/components/app/StorePanel";

export default function StoreInfo() {
  const navigate = useNavigate();
  return (
    <Screen>
      <BackHeader title="매장 안내" onBack={() => navigate("/result")} />
      <div className="px-5 pt-1 pb-8">
        <StorePanel />
      </div>
    </Screen>
  );
}
