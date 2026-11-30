export type GameFlags = {
  hasStarter: boolean;
  canSurf: boolean;
  hasOldRod: boolean;
  hasGoodRod: boolean;
  hasSuperRod: boolean;
  canRockSmash: boolean;
};

export type GameFlag = keyof GameFlags;
