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

  it("the placeholder defines the project details sections", () => {
    const placeholderEntry = Object.entries(projectFiles).find(([path]) =>
      path.endsWith("/placeholder.json"),
    );

    expect(placeholderEntry).toBeDefined();
    const project = parseProjectData(placeholderEntry?.[1]);

    expect(project.stats).toHaveLength(4);
    expect(project.architecture).toMatchObject({
      eyebrow: "Section label",
      title: "Architecture Title",
      columns: expect.any(Array),
    });
    expect(project.architecture?.columns).toHaveLength(4);
    expect(project.architecture?.columns.map((column) => column.length)).toEqual([
      1, 1, 1, 2,
    ]);
    expect(project.architecture?.columns[1]?.[0]?.variant).toBe("emphasis");
    expect(project.architecture?.columns[3]?.map((node) => node.variant)).toEqual([
      "interface",
      "interface",
    ]);
    expect(project.architecture?.decisions).toHaveLength(3);
    expect(project.architecture?.decisions?.map((decision) => decision.title)).toEqual([
      "Decision title 1",
      "Decision title 2",
      "Decision title 3",
    ]);
    expect(project.architecture?.readMore?.label).toBe("Further reading:");
    expect(project.architecture?.readMore?.links).toHaveLength(2);
    expect(project.figures).toMatchObject({
      eyebrow: "Section label",
      title: "Figures Title",
    });
    expect(project.figures?.items).toHaveLength(2);
    expect(project.figures?.items.map((figure) => figure.src)).toEqual([
      "placeholders/media-1.svg",
      "placeholders/media-2.svg",
    ]);
    expect(project.figures?.items.map((figure) => figure.alt)).toEqual([
      "Placeholder figure 1",
      "Placeholder figure 2",
    ]);
    expect(project.callToAction?.links.map((link) => link.variant)).toEqual([
      "primary",
      "secondary",
      "tertiary",
    ]);

    const hrefs = [
      ...(project.architecture?.decisions?.map((decision) => decision.link?.href) ?? []),
      ...(project.architecture?.readMore?.links.map((link) => link.href) ?? []),
      ...(project.callToAction?.links.map((link) => link.href) ?? []),
    ];
    expect(hrefs.length).toBeGreaterThan(0);
    expect(hrefs.every((href) => href?.startsWith("https://"))).toBe(true);
  });
});
