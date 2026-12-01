import { useState } from "react";
import { getVillagerImage } from "../../data/townHalls";

interface VillagerCompanionProps {
  number: number;
  message: string;
}

export function VillagerCompanion({ number, message }: VillagerCompanionProps) {
  const [failed, setFailed] = useState(false);

  return (
    <aside className="villager-companion" aria-label="Villager speaking">
      <div className="villager-speech" aria-live="polite">
        <span className="villager-speech-label">A WORD FROM THE VILLAGE</span>
        <p className="villager-message">{message}</p>
      </div>
      {!failed ? (
        <img
          className="villager-portrait"
          src={getVillagerImage(number)}
          alt="Clash of Clans villager"
          width="240"
          height="300"
          loading="lazy"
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
