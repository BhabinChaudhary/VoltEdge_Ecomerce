import type { SearchSuggestion } from "@/types/search";

export const TRENDING_SEARCHES: string[] = [
  "OLED 8K TV",
  "French door refrigerator",
  "Smart dishwasher",
  "Dyson cordless vacuum",
  "Air purifier HEPA",
  "WashTower laundry",
  "Dolby Atmos soundbar",
  "Matter smart hub",
];

export const PREDICTIVE_QUERIES: string[] = [
  "quantum oled",
  "bespoke fridge",
  "steam oven",
  "cordless vacuum laser",
  "heat pump dryer",
  "quiet dishwasher",
  "pureflow hepa",
  "symphony soundbar",
  "instaview craft ice",
  "nexus matter hub",
];

export const DEFAULT_SUGGESTIONS: SearchSuggestion[] = [
  {
    id: "s-tv",
    text: "Best OLED TVs 2026",
    type: "query",
    categoryId: "tvs",
  },
  {
    id: "s-fridge",
    text: "Energy efficient refrigerators",
    type: "query",
    categoryId: "refrigerators",
  },
  {
    id: "s-laundry",
    text: "AI washing machines",
    type: "query",
    categoryId: "washing-machines",
  },
  {
    id: "s-climate",
    text: "Smart air purifiers",
    type: "query",
    categoryId: "air-conditioners",
  },
  {
    id: "s-kitchen",
    text: "Steam convection ovens",
    type: "query",
    categoryId: "kitchen",
  },
  {
    id: "s-smart",
    text: "Matter compatible hubs",
    type: "query",
    categoryId: "smart-home",
  },
];
