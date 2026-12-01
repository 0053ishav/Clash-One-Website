import { useState } from "react";
import { getVillagerImage } from "../../data/townHalls";

interface VillagerCompanionProps {
  number: number;
  message: string;
  active: boolean;
}

export function VillagerCompanion({ number, message, active }: VillagerCompanionProps) {
  const [failed, setFailed] = useState(false);

  return (
    <aside className={`villager-companion ${active ? "is-visible" : ""}`} aria-label="Villager message" aria-hidden={!active}>
      <p className="villager-message">{message}</p>
      {!failed ? (
        <img
          className="villager-portrait"
          src={getVillagerImage(number)}
          alt="Clash of Clans villager"
          width="160"
          height="190"
          loading="eager"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="villager-placeholder" aria-hidden="true">
          <span>Villager</span>
        </div>
      )}
    </aside>
  );
}
