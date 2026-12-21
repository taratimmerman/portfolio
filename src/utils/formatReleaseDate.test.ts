import { describe, expect, it } from "vitest";
import { formatReleaseDate } from "./formatReleaseDate";

describe("formatReleaseDate", () => {
  it.each([
    ["2026-12-20", "Dec 20th, 2026"],
    ["2026-01-01", "Jan 1st, 2026"],
  ])("formats %s as %s", (iso, expected) => {
    expect(formatReleaseDate(iso)).toBe(expected);
  });

  it.each([
    [1, "1st"],
    [2, "2nd"],
    [3, "3rd"],
    [4, "4th"],
    [11, "11th"],
    [12, "12th"],
    [13, "13th"],
    [21, "21st"],
    [22, "22nd"],
    [23, "23rd"],
    [31, "31st"],
  ])("uses the correct ordinal suffix for day %i", (day, expected) => {
    const iso = `2026-01-${String(day).padStart(2, "0")}`;

    expect(formatReleaseDate(iso)).toBe(`Jan ${expected}, 2026`);
  });
});
