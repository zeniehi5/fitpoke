import symbol from "@/assets/logo/symbol.svg";
import { pokePhoto } from "@/data/pokePhotos";
import { cn } from "@/lib/utils";

interface PokePhotoProps {
  readonly id: string | undefined;
  readonly className?: string;
}

/** 둥근 그릇 모양의 포케 사진. 사진이 없으면 심볼을 보여준다. */
export function PokePhoto({ id, className }: PokePhotoProps) {
  const photo = pokePhoto(id);
  return (
    <span
      className={cn(
        "flex aspect-square items-center justify-center overflow-hidden rounded-full bg-lime-soft",
        className
      )}
    >
      {photo ? (
        <img src={photo} alt="" className="size-full object-cover" />
      ) : (
        <img src={symbol} alt="" className="w-2/5" />
      )}
    </span>
  );
}
