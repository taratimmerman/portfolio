import { describe, expect, it } from "vitest";
import { placeholderProject } from "./placeholderProject";

describe("placeholderProject", () => {
  it("exports the placeholder project with its release date", () => {
    expect(placeholderProject.id).toBe("placeholder");
    expect(placeholderProject.releaseDate).toBe("2026-12-20");
  });
});
