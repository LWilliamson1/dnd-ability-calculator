export const ABILITY_NAMES = [
  'STRENGTH',
  'DEXTERITY',
  'CONSTITUTION',
  'INTELLIGENCE',
  'WISDOM',
  'CHARISMA',
];

export const MIN_SCORE = 6;
export const MAX_SCORE = 20;
export const DEFAULT_BUDGET = 200;

export const SCORE_OPTIONS = Array.from(
  { length: MAX_SCORE - MIN_SCORE + 1 },
  (_, i) => MIN_SCORE + i,
);

/** Parses a racial bonus field; blank or non-numeric input counts as 0. */
export function parseRacialBonus(value) {
  return Number.parseInt(value, 10) || 0;
}

/** Final ability score: base score plus racial bonus. */
export function getTotalScore(score, racial = 0) {
  return score + racial;
}

/** Standard D&D ability modifier, e.g. 10 -> 0, 15 -> +2, 7 -> -2. */
export function getModifier(score, racial = 0) {
  return Math.floor(getTotalScore(score, racial) / 2) - 5;
}

/** Point-buy cost of one base score (racial bonuses are free). */
export function getPointCost(score) {
  return Math.ceil(score ** 2 / 10) + score;
}

/** Total point-buy cost of a list of base scores. */
export function getTotalPointCost(scores) {
  return scores.reduce((sum, score) => sum + getPointCost(score), 0);
}
