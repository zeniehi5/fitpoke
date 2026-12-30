import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { BackHeader, BottomBar, Screen } from "@/components/app/Screen";
import { Button } from "@/components/ui/button";
import { pokePhoto } from "@/data/pokePhotos";
import { bowlName, compositionLines, missingStep } from "@/features/bowl/bowl";
import { renderPokeCard } from "@/features/share/pokeCard";
import { SaveImageDialog } from "@/features/share/SaveImageDialog";
import { saveFile } from "@/features/share/share";
import { usePlan } from "@/state/plan-context";

type CardState =
  | { readonly status: "loading" }
  | { readonly status: "failed" }
  | { readonly status: "ready"; readonly file: File; readonly url: string };

export default function CardPage() {
  const navigate = useNavigate();
  const { bowl } = usePlan();
  const incomplete = Boolean(missingStep(bowl));
  const [card, setCard] = useState<CardState>({ status: "loading" });
  const [manualFile, setManualFile] = useState<File | null>(null);

  const content = useMemo(
    () => ({
      name: bowlName(bowl),
      photo: pokePhoto(bowl.poke[0]),
      lines: compositionLines(bowl),
    }),
    [bowl]
  );

  useEffect(() => {
    if (incomplete) return;
    let active = true;
    let url: string | null = null;
    renderPokeCard(content).then(
      (file) => {
        if (!active) return;
        url = URL.createObjectURL(file);
        setCard({ status: "ready", file, url });
      },
      () => {
        if (active) setCard({ status: "failed" });
      }
    );
    return () => {
      active = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [content, incomplete]);

  if (incomplete) return <Navigate to="/result" replace />;

  return (
    <Screen>
      <BackHeader title="나만의 포케 카드" onBack={() => navigate(-1)} />
      <div className="flex flex-1 items-center justify-center px-5 py-2">
        {card.status === "ready" ? (
          <img
            src={card.url}
            alt={`${content.name} 카드`}
            className="max-h-[66dvh] rounded-2xl shadow-[0_18px_40px_-12px_rgb(15_24_34/0.45)] motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-90 motion-safe:slide-in-from-bottom-8 motion-safe:duration-500"
          />
        ) : (
          <p role="status" className="text-sm text-muted-foreground">
            {card.status === "loading"
              ? "카드를 만들고 있어요"
              : "카드를 만들지 못했어요. 뒤로 갔다가 다시 열어주세요"}
          </p>
        )}
      </div>
      <BottomBar>
        <Button asChild size="cta" variant="outline" className="w-auto shrink-0 text-sm">
          <Link to="/">처음으로</Link>
        </Button>
        <Button
          size="cta"
          disabled={card.status !== "ready"}
          onClick={async () => {
            if (card.status === "ready") setManualFile(await saveFile(card.file));
          }}
        >
          이미지 저장
        </Button>
      </BottomBar>
      <SaveImageDialog file={manualFile} onClose={() => setManualFile(null)} />
    </Screen>
  );
}
