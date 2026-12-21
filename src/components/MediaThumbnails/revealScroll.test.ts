import { describe, expect, it } from "vitest";
import { getRevealScrollLeft } from "./revealScroll";

describe("getRevealScrollLeft", () => {
  it("keeps the current position when the item is fully in view", () => {
    expect(
      getRevealScrollLeft({
        itemLeft: 120,
        itemWidth: 100,
        viewWidth: 300,
        current: 100,
      }),
    ).toBe(100);
  });

  it("scrolls to the item's left edge when it is left of the view", () => {
    expect(
      getRevealScrollLeft({
        itemLeft: 80,
        itemWidth: 100,
        viewWidth: 300,
        current: 100,
      }),
    ).toBe(80);
  });

  it("scrolls to the item's right edge when it overflows the view", () => {
    expect(
      getRevealScrollLeft({
        itemLeft: 350,
        itemWidth: 100,
        viewWidth: 300,
        current: 100,
      }),
    ).toBe(150);
  });

  it.each([
    { itemLeft: 100, itemWidth: 100, viewWidth: 300, current: 100 },
    { itemLeft: 300, itemWidth: 100, viewWidth: 300, current: 100 },
  ])("keeps the current position when the item is flush with an edge", (input) => {
    expect(getRevealScrollLeft(input)).toBe(input.current);
  });
});
