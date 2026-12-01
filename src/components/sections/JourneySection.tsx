import { useEffect, useState } from "react";
import { getVillagerImage, TOWN_HALL_SCENES } from "../../data/townHalls";
import { preloadImage } from "../../utils/imageCache";
import { TownHallArtwork } from "../townhall/TownHallArtwork";
import { VillagerCompanion } from "../townhall/VillagerCompanion";

const villagerMoments: Record<number, { number: number; message: string }> = {
  1: { number: 1, message: "Every great village starts with one big idea." },
  3: { number: 2, message: "Look how far the village has come!" },
  5: { number: 3, message: "New challenges call for a better plan." },
  7: { number: 4, message: "Keep building. The next era is waiting." },
  9: { number: 5, message: "Your journey is still being written." },
};

export function JourneySection() {
  const [activeScene, setActiveScene] = useState(0);

  useEffect(() => {
    // Warm the browser cache for every villager before their scene becomes active.
    for (const { number } of Object.values(villagerMoments)) {
      preloadImage(getVillagerImage(number));
    }
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-journey-scene]");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActiveScene(Number((entry.target as HTMLElement).dataset.journeyScene));
        }
      }
    }, { rootMargin: "-35% 0px -45% 0px", threshold: 0 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="journey-section" id="journey" aria-label="Town Hall progression journey">
      <header className="journey-heading">
        <span className="section-eyebrow">THE TOWN HALL CHRONICLE</span>
        <h2>Every level leaves<br />its mark.</h2>
        <p>Travel back through the generations that built the village you know today.</p>
      </header>
      <div className="journey-scenes">
        {TOWN_HALL_SCENES.map((scene, index) => {
          const villager = villagerMoments[scene.id];
          return (
            <article
              className={`journey-scene scene-tone-${index % 4} ${activeScene === index ? "is-active" : ""}`}
              key={scene.id}
              data-journey-scene={index}
              aria-label={`Town Hall levels ${scene.levels[0]} and ${scene.levels[1]}`}
            >
              <div className="scene-backdrop" aria-hidden="true">
                <span className="scene-sun" />
                <span className="scene-hill scene-hill-back" />
                <span className="scene-hill scene-hill-front" />
                <span className="scene-ground" />
              </div>
              <div className="scene-story">
                <span className="scene-era">{scene.title}</span>
                <h3>{scene.levels[0] < 5 ? "The village takes shape." : scene.levels[0] < 11 ? "A little bigger. A lot stronger." : scene.levels[0] < 17 ? "The long game begins." : "The frontier keeps moving."}</h3>
                <p>{scene.levels[0] < 5 ? "The earliest days are all about making a home and finding your rhythm." : scene.levels[0] < 11 ? "New structures and new possibilities change what a village can become." : "Years of progress come together in a village built one decision at a time."}</p>
                <span className="scene-level-range">TOWN HALL {String(scene.levels[0]).padStart(2, "0")} <i /> {String(scene.levels[1]).padStart(2, "0")}</span>
              </div>
              <div className="scene-townhalls">
                {scene.levels.map((level, position) => (
                  <figure className={`scene-townhall scene-townhall-${position + 1}`} key={level}>
                    <TownHallArtwork level={level} />
                    <figcaption>TH {String(level).padStart(2, "0")}</figcaption>
                  </figure>
                ))}
              </div>
              {villager && <VillagerCompanion number={villager.number} message={villager.message} active={activeScene === index} />}
            </article>
          );
        })}
      </div>
    </section>
  );
}
