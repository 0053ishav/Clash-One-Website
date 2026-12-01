import { useState } from "react";
import { getTownHallImage } from "../../data/townHalls";

interface TownHallArtworkProps {
  level: number;
  className?: string;
  priority?: boolean;
}

export function TownHallArtwork({ level, className = "", priority = false }: TownHallArtworkProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`townhall-artwork ${className}`} data-level={level}>
      {!failed ? (
        <img
          src={getTownHallImage(level)}
          alt={`Clash of Clans Town Hall level ${level}`}
          width="640"
          height="640"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="townhall-artwork-fallback" role="img" aria-label={`Town Hall level ${level} image unavailable`}>
          <span>TH</span><strong>{String(level).padStart(2, "0")}</strong>
        </div>
      )}
    </div>
  );
}
