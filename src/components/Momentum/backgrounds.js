const imports = import.meta.glob("../../assets/images/{morning,day,evening,night}/*.jpg", {
  eager: true,
  import: "default",
});

/** Background image URLs grouped by time of day, sorted by file name */
export const backgrounds = { morning: [], day: [], evening: [], night: [] };

for (const path of Object.keys(imports).sort()) {
  const period = path.split("/").at(-2);
  backgrounds[period].push(imports[path]);
}

export function getPeriodOfDay(hour) {
  if (hour < 6) return "night";
  if (hour < 12) return "morning";
  if (hour < 18) return "day";
  return "evening";
}

/**
 * Picks a random background for the given hour, avoiding `current`
 * so that "Refresh" always shows a different picture.
 */
export function pickBackground(hour, current, list = backgrounds[getPeriodOfDay(hour)], random = Math.random) {
  const candidates = list.length > 1 ? list.filter((src) => src !== current) : list;
  return candidates[Math.floor(random() * candidates.length)];
}
