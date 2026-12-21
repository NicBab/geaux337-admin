import type { EventCategory } from "./events.types";

export const categoryLabels: Record<EventCategory, string> = {
  music: "Music",
  food: "Food & Drink",
  festivals: "Festivals",
  family: "Family",
  sports: "Sports",
  arts: "Arts & Culture",
  nightlife: "Nightlife",
};

export const CATEGORIES = (Object.keys(categoryLabels) as EventCategory[]).map(
  (id) => ({ id, long: categoryLabels[id] }),
);

export const CITIES = [
  { id: "Lafayette", label: "Lafayette" },
  { id: "Youngsville", label: "Youngsville" },
  { id: "Broussard", label: "Broussard" },
  { id: "Scott", label: "Scott" },
  { id: "Carencro", label: "Carencro" },
];
