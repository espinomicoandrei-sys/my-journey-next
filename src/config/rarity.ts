export const rarityLabels = ["Common", "Rare", "Legendary"] as const;

export type Rarity = (typeof rarityLabels)[number];

export const rarityColors: Record<Rarity, string> = {
  Common: "var(--rarity-common)",
  Rare: "var(--rarity-rare)",
  Legendary: "var(--rarity-legendary)",
};
