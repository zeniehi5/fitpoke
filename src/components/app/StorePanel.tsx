import { STORE } from "@/config/store";
import { Panel } from "./Panel";
import { PillLink } from "./Pill";

export function StorePanel() {
  return (
    <Panel className="gap-3">
      {STORE.photo && (
        <img
          src={STORE.photo}
          alt={`${STORE.name} 매장`}
          loading="lazy"
          className="aspect-[3/2] w-full rounded-xl object-cover"
        />
      )}
      <h2 className="font-bold">{STORE.name}</h2>
      <p className="text-[13px] leading-[1.6] text-muted-foreground">
        {STORE.address}
        <br />
        {STORE.hours}
      </p>
      <div className="flex flex-wrap gap-2">
        <PillLink href={STORE.links.naverMap}>네이버 지도</PillLink>
        <PillLink href={STORE.links.googleMap}>구글 지도</PillLink>
        <PillLink href={STORE.links.instagram}>인스타그램</PillLink>
      </div>
    </Panel>
  );
}
