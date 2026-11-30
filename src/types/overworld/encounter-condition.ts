import type { GameFlag } from '#/types/game-flags.ts';

/** Flags that must be present or absent for an encounter to be available. */
export type EncounterCondition = {
  /** All of these flags must be set. */
  requires?: readonly GameFlag[];
  /** None of these flags may be set. */
  forbids?: readonly GameFlag[];
};
