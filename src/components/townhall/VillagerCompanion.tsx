import { useState } from "react";
import { getVillagerImage } from "../../data/townHalls";

interface VillagerCompanionProps {
  number: number;
  message: string;
}

export function VillagerCompanion({ number, message }: VillagerCompanionProps) {
  const [failed, setFailed] = useState(false);

  return (
    <aside className="villager-companion" aria-label="Villager message">
      <p className="villager-message">{message}</p>
      {!failed ? (
        <img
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
