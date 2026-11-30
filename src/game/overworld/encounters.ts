import type { GameFlag, GameFlags } from '#/types/game-flags.ts';
import type { EncounterCondition } from '#/types/overworld/encounter-condition.ts';
import type { EncounterMethod } from '#/types/overworld/route-encounter.ts';

// Flag needed to trigger encounters of a method; the rest need none.
const METHOD_FLAGS: Partial<Record<EncounterMethod, GameFlag>> = {
  surf: 'canSurf',
  oldrod: 'hasOldRod',
  goodrod: 'hasGoodRod',
  superrod: 'hasSuperRod',
  rocksmash: 'canRockSmash',
};

/** Whether the player's flags allow encounters of a method. */
export function isMethodUnlocked(method: EncounterMethod, flags: GameFlags): boolean {
  const flag = METHOD_FLAGS[method];
  return !flag || flags[flag];
}

/** Condition key of a trainer: its name and nth same-name occurrence, in page order. */
export function trainerConditionKey(name: string, occurrence: number): string {
  return `${name}#${occurrence}`;
}

/** Whether the player's flags meet an encounter condition (true when the encounter has none). */
export function meetsCondition(condition: EncounterCondition | undefined, flags: GameFlags): boolean {
  return (condition?.requires ?? []).every(flag => flags[flag])
    && (condition?.forbids ?? []).every(flag => !flags[flag]);
}
