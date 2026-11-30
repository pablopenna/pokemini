import { trainerConditionKey } from '#/game/overworld/encounters.ts';
import { KANTO_BADGES } from '#/types/game-flags.ts';
import type { EncounterCondition } from '#/types/overworld/encounter-condition.ts';
import { Location } from '#/types/overworld/location.ts';

// Optional conditions (all must be met) to trigger a trainer encounter, keyed by location
// then trainer. Kept apart from the scraped route JSON so that re-scraping doesn't overwrite it.
export const ENCOUNTER_CONDITIONS: Partial<Record<Location, Partial<Record<string, EncounterCondition>>>> = {
  [Location.Route22]: {
    // First rival battle, at the start of the game.
    [trainerConditionKey('Rival Blue', 0)]: { forbids: ['hasBoulderBadge'] },
    [trainerConditionKey('Rival Blue', 1)]: { forbids: ['hasBoulderBadge'] },
    [trainerConditionKey('Rival Blue', 2)]: { forbids: ['hasBoulderBadge'] },
    // Rematch on the way to the Pokémon League.
    [trainerConditionKey('Rival Blue', 3)]: { requires: KANTO_BADGES },
    [trainerConditionKey('Rival Blue', 4)]: { requires: KANTO_BADGES },
    [trainerConditionKey('Rival Blue', 5)]: { requires: KANTO_BADGES },
  },
};
