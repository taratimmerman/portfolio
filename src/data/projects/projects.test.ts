import { describe, expect, it } from "vitest";
import { parseProjectData } from "../projectData";

const projectFiles = import.meta.glob("./*.json", {
  eager: true,
  import: "default",
});

describe("project data files", () => {
  it("finds at least one project file", () => {
    expect(Object.keys(projectFiles).length).toBeGreaterThan(0);
  });

  it.each(Object.entries(projectFiles))("%s passes project validation", (_, json) => {
    expect(() => parseProjectData(json)).not.toThrow();
  });

  it.each(Object.entries(projectFiles))("%s has a filename stem matching its id", (path, json) => {
    const project = parseProjectData(json);
    const fileStem = path.split("/").at(-1)?.replace(/\.json$/, "");

    expect(fileStem).toBe(project.id);
  });

  it("the placeholder has more than five images and includes a video", () => {
    const placeholderEntry = Object.entries(projectFiles).find(([path]) =>
      path.endsWith("/placeholder.json"),
    );

    expect(placeholderEntry).toBeDefined();
    const project = parseProjectData(placeholderEntry?.[1]);
    const imageCount = project.media.filter((item) => item.type === "image").length;

    expect(project.media.length).toBeGreaterThan(5);
    expect(imageCount).toBeGreaterThan(0);
    expect(project.media.some((item) => item.type === "video")).toBe(true);
  });
});
