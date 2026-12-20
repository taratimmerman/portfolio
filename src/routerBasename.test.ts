import { describe, expect, it } from "vitest";
import { getBasename } from "./routerBasename";

describe("getBasename", () => {
  it.each([
    ["/", "/"],
    ["/portfolio/", "/portfolio"],
    ["/portfolio", "/portfolio"],
    ["/a/b/", "/a/b"],
  ])("returns %s as %s", (baseUrl, expected) => {
    expect(getBasename(baseUrl)).toBe(expected);
  });
});
