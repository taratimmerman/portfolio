import { describe, expect, it } from "vitest";
import { resolveMediaSrc } from "./resolveMediaSrc";

describe("resolveMediaSrc", () => {
  it.each([
    ["a/b.jpg", "/", "/a/b.jpg"],
    ["a/b.jpg", "/portfolio/", "/portfolio/a/b.jpg"],
    ["/a/b.jpg", "/portfolio/", "/portfolio/a/b.jpg"],
    ["a/b.jpg", "/portfolio", "/portfolio/a/b.jpg"],
  ])("resolves %s against %s", (src, baseUrl, expected) => {
    expect(resolveMediaSrc(src, baseUrl)).toBe(expected);
  });

  it.each([
    "https://x.com/a.png",
    "data:image/png;base64,AAAA",
    "//cdn.x/a.png",
  ])("leaves absolute URL %s unchanged", (src) => {
    expect(resolveMediaSrc(src, "/portfolio/")).toBe(src);
  });
});
