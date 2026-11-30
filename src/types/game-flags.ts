export type GameFlags = {
  hasStarter: boolean;
  canSurf: boolean;
  hasOldRod: boolean;
  hasGoodRod: boolean;
  hasSuperRod: boolean;
  canRockSmash: boolean;
  hasBoulderBadge: boolean;
  hasCascadeBadge: boolean;
  hasThunderBadge: boolean;
  hasRainbowBadge: boolean;
  hasSoulBadge: boolean;
  hasMarshBadge: boolean;
  hasVolcanoBadge: boolean;
  hasEarthBadge: boolean;
};

export type GameFlag = keyof GameFlags;

/** Kanto gym badges, in the order they are earned. */
export const KANTO_BADGES: readonly GameFlag[] = [
  'hasBoulderBadge',
  'hasCascadeBadge',
  'hasThunderBadge',
  'hasRainbowBadge',
  'hasSoulBadge',
  'hasMarshBadge',
  'hasVolcanoBadge',
  'hasEarthBadge',
];
