import { describe, expect, it } from "vitest";
import { stepIndex } from "./mediaNavigation";

const cases: Array<{
  current: number;
  count: number;
  direction: 1 | -1;
  expected: number;
}> = [
  { current: 0, count: 5, direction: 1, expected: 1 },
  { current: 4, count: 5, direction: 1, expected: 0 },
  { current: 0, count: 5, direction: -1, expected: 4 },
  { current: 0, count: 1, direction: 1, expected: 0 },
  { current: 0, count: 1, direction: -1, expected: 0 },
  { current: 0, count: 0, direction: 1, expected: 0 },
];

describe("stepIndex", () => {
  it.each(cases)(
    "steps from $current through $count items in direction $direction",
    ({ current, count, direction, expected }) => {
      expect(stepIndex(current, count, direction)).toBe(expected);
    },
  );
});
