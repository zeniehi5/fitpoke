import { Link } from "react-router-dom";
import heroBowl from "@/assets/images/hero-bowl.webp";
import slogan from "@/assets/images/slogan.svg";
import logo from "@/assets/logo/logo_fitpoke.svg";
import { Screen } from "@/components/app/Screen";
import { Button } from "@/components/ui/button";

/** BI 가이드의 키비주얼(딥그린 바탕, 기울어진 붓글씨 슬로건)을 세로 화면에 맞춘 첫 화면 */
export default function Landing() {
  return (
    <Screen className="relative h-dvh min-h-[480px] overflow-hidden bg-green text-white">
      <img
        src={logo}
        alt="피트포케"
        width={102}
        height={40}
        className="mx-5 mt-[max(1.75rem,env(safe-area-inset-top))] shrink-0 self-start brightness-0 invert"
      />
      {/* 슬로건은 남는 높이에 맞춰 커진다. 볼은 진한 재료가 글씨 뒤에 오도록 돌려 둔다. */}
      <div className="relative min-h-0 flex-1">
        <img
          src={heroBowl}
          alt=""
          className="absolute top-[52%] -right-[22%] aspect-square w-[104%] max-w-none rotate-[75deg] rounded-full"
        />
        <img
          src={slogan}
          alt="Feel good, Fit better"
          className="absolute inset-x-0 top-4 h-[84%] w-full object-contain object-left-top px-4"
        />
      </div>
      <div className="relative flex shrink-0 flex-col gap-4 bg-green px-5 pt-1 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        {/* 로고 심볼의 그릇 곡선 */}
        <svg
          aria-hidden
          viewBox="0 0 100 9"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-[calc(100%-2px)] aspect-[100/9] w-full fill-green"
        >
          <path d="M0 0Q50 17 100 0V9H0Z" />
        </svg>
        <h1 className="relative text-center text-[17px] font-medium">
          내 목표에 맞춘 포케 한 그릇
        </h1>
        <Button asChild size="cta" className="h-14 bg-lime text-ink hover:bg-lime/90">
          <Link to="/start/goal">내 포케 만들기</Link>
        </Button>
      </div>
    </Screen>
  );
}
