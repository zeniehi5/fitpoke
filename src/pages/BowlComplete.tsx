import { Link, Navigate, useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import logo from "@/assets/logo/logo_fitpoke.svg";
import { PokePhoto } from "@/components/app/PokePhoto";
import { BackHeader, BottomBar, Screen } from "@/components/app/Screen";
import { Button } from "@/components/ui/button";
import { bowlName, compositionLines, missingStep } from "@/features/bowl/bowl";
import { usePlan } from "@/state/plan-context";

export default function BowlComplete() {
  const navigate = useNavigate();
  const { bowl } = usePlan();

  if (missingStep(bowl)) return <Navigate to="/result" replace />;

  return (
    <Screen className="bg-green text-white">
      <BackHeader title="내 포케 완성" onBack={() => navigate(-1)} />
      <div className="px-5 pt-3 pb-8">
        {/* 주문서가 나오는 출력구 */}
        <div aria-hidden className="h-4 rounded-full bg-ink shadow-[inset_0_2px_4px_rgb(0_0_0/0.6)]" />
        {/* 그림자는 톱니 모양을 따라가도록 바깥에 준다. */}
        <div className="-mt-2 overflow-hidden px-3 pb-5">
          <div className="drop-shadow-[0_8px_14px_rgb(0_0_0/0.3)] motion-safe:animate-in motion-safe:duration-700 motion-safe:slide-in-from-top-full">
            <section className="receipt-edge flex flex-col bg-card px-5 pt-6 pb-9 text-ink">
              <div className="flex items-end justify-between border-b-2 border-ink pb-3">
                <h2 className="text-[22px] leading-none font-extrabold">주문서</h2>
                <img src={logo} alt="피트포케" width={71} height={28} />
              </div>
              <div className="flex flex-col items-center gap-4 py-6">
                <span className="relative w-[184px]">
                  <PokePhoto
                    id={bowl.poke[0]}
                    className="w-full ring-4 ring-ink ring-offset-4 ring-offset-card"
                  />
                  <span className="absolute right-1 bottom-1 flex size-11 items-center justify-center rounded-full border-4 border-card bg-lime">
                    <Check className="size-5" strokeWidth={3.5} aria-hidden />
                  </span>
                </span>
                <h3 className="rounded-full bg-ink px-5 py-1.5 text-xl font-bold text-white">
                  {bowlName(bowl)}
                </h3>
              </div>
              <dl className="flex flex-col gap-3 border-y-2 border-dashed border-control py-5">
                {compositionLines(bowl).map(({ title, value }) => (
                  <div key={title} className="flex justify-between gap-5 text-[15px]">
                    <dt className="shrink-0 text-muted-foreground">{title}</dt>
                    <dd className="text-right font-bold">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="pt-4 text-center text-xs text-muted-foreground">
                매장에서 이 구성으로 주문하세요 · 사진은 예시예요
              </p>
            </section>
          </div>
        </div>
      </div>
      <BottomBar className="bg-green">
        <Button
          asChild
          size="cta"
          variant="outline"
          className="w-auto shrink-0 border-white/40 bg-transparent text-sm text-white hover:bg-white/10 hover:text-white"
        >
          <Link to="/build">다시 고르기</Link>
        </Button>
        <Button asChild size="cta" className="bg-lime text-ink hover:bg-lime/90">
          <Link to="/card">포케 카드 만들기</Link>
        </Button>
      </BottomBar>
    </Screen>
  );
}
