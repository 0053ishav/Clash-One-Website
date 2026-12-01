export const TOWN_HALL_ASSET_BASE = "https://cdn.clashwidget.online/v2/home/townhalls";
export const VILLAGER_ASSET_BASE = "https://cdn.clashwidget.online/v2/home/others/villager";

export interface TownHall {
  readonly level: number;
  readonly name: string;
  readonly era: string;
  readonly description: string;
}

export const TOWN_HALLS: readonly TownHall[] = [
  { level: 1, name: "The first step", era: "The beginning", description: "A small village, a big idea. Every great base starts with a single building." },
  { level: 2, name: "First foundations", era: "The beginning", description: "The village starts to take shape as new defenses join the journey." },
  { level: 3, name: "Growing stronger", era: "Finding your feet", description: "More room to build, more choices to make, and more ways to protect your home." },
  { level: 4, name: "A village takes shape", era: "Finding your feet", description: "The foundations are set. Your village is becoming your own." },
  { level: 5, name: "A new chapter", era: "Building momentum", description: "New possibilities open up. The next upgrade is never the last." },
  { level: 6, name: "Ready for more", era: "Building momentum", description: "The village grows into a stronger, busier place." },
  { level: 7, name: "A different scale", era: "Raising the stakes", description: "Bigger ambitions call for smarter planning." },
  { level: 8, name: "Stronger together", era: "Raising the stakes", description: "Every corner of the village has a role to play." },
  { level: 9, name: "The next frontier", era: "The long game", description: "Progress is no longer just about building. It is about making every move count." },
  { level: 10, name: "A new standard", era: "The long game", description: "A new generation of village design comes into view." },
  { level: 11, name: "Into a new age", era: "The modern era", description: "The village enters a new age of scale, detail, and strategy." },
  { level: 12, name: "Power and precision", era: "The modern era", description: "A stronger base asks for a sharper plan." },
  { level: 13, name: "The bigger picture", era: "Beyond the familiar", description: "The journey keeps changing, and so does the way you approach it." },
  { level: 14, name: "Built to last", era: "Beyond the familiar", description: "Every upgrade adds another layer to the story." },
  { level: 15, name: "The late game", era: "The late game", description: "Experience and patience become part of your strongest defense." },
  { level: 16, name: "A village of its own", era: "The late game", description: "A long journey is visible in every part of the village." },
  { level: 17, name: "The frontier moves", era: "The frontier", description: "The frontier moves again. There is always another challenge." },
  { level: 18, name: "The next horizon", era: "The frontier", description: "A village shaped by years of decisions, ready for what comes next." },
  { level: 19, name: "The latest era", era: "The next chapter", description: "The latest Town Hall marks another milestone in the journey." },
] as const;

export function getTownHallImage(level: number): string {
  return `${TOWN_HALL_ASSET_BASE}/${level}.png`;
}

export function getVillagerImage(number: number): string {
  return `${VILLAGER_ASSET_BASE}/${number}.png`;
}

export const TOWN_HALL_SCENES = Array.from({ length: 9 }, (_, index) => {
  const firstLevel = index * 2 + 1;
  return {
    id: index + 1,
    levels: [firstLevel, firstLevel + 1] as const,
    title: TOWN_HALLS[firstLevel - 1].era,
  };
});
