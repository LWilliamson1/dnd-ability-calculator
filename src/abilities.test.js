import {
  SCORE_OPTIONS,
  getModifier,
  getPointCost,
  getTotalPointCost,
  getTotalScore,
  parseRacialBonus,
} from './abilities.js';

describe('SCORE_OPTIONS', () => {
  it('covers 6 through 20', () => {
    expect(SCORE_OPTIONS[0]).toBe(6);
    expect(SCORE_OPTIONS.at(-1)).toBe(20);
    expect(SCORE_OPTIONS).toHaveLength(15);
  });
});

describe('getModifier', () => {
  it.each([
    [6, -2],
    [7, -2],
    [8, -1],
    [10, 0],
    [11, 0],
    [15, 2],
    [18, 4],
    [20, 5],
  ])('score %i has modifier %i', (score, expected) => {
    expect(getModifier(score)).toBe(expected);
  });

  it('includes the racial bonus', () => {
    expect(getModifier(15, 1)).toBe(3);
    expect(getModifier(10, -2)).toBe(-1);
  });
});

describe('getTotalScore', () => {
  it('adds the racial bonus to the base score', () => {
    expect(getTotalScore(14)).toBe(14);
    expect(getTotalScore(14, 2)).toBe(16);
  });
});

describe('parseRacialBonus', () => {
  it.each([
    ['', 0],
    ['2', 2],
    ['-1', -1],
    ['abc', 0],
  ])('parses %j as %i', (input, expected) => {
    expect(parseRacialBonus(input)).toBe(expected);
  });
});

describe('point costs', () => {
  it('costs ceil(score^2 / 10) + score per ability', () => {
    expect(getPointCost(6)).toBe(10);
    expect(getPointCost(15)).toBe(38);
    expect(getPointCost(20)).toBe(60);
  });

  it('sums the cost of all abilities', () => {
    expect(getTotalPointCost([6, 6, 6, 6, 6, 6])).toBe(60);
    expect(getTotalPointCost([15, 14, 13, 12, 10, 8])).toBe(38 + 34 + 30 + 27 + 20 + 15);
  });
});
