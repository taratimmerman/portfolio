import { describe, expect, it } from "vitest";
import { resolveProjectAssets } from "./resolveProjectAssets";

describe("resolveProjectAssets", () => {
  it("resolves the logo, media sources, and posters", () => {
    const project = {
      id: "project-1",
      title: "Project",
      tags: ["design"],
      logo: { src: "/logos/project.svg", alt: "Project logo" },
      media: [
        { src: "/media/project.jpg", poster: "/posters/project.jpg" },
        { src: "media/demo.mp4", poster: "posters/demo.jpg" },
      ],
      description: "A project",
    };

    expect(resolveProjectAssets(project, "/portfolio/")).toEqual({
      ...project,
      logo: { ...project.logo, src: "/portfolio/logos/project.svg" },
      media: [
        {
          ...project.media[0],
          src: "/portfolio/media/project.jpg",
          poster: "/portfolio/posters/project.jpg",
        },
        {
          ...project.media[1],
          src: "/portfolio/media/demo.mp4",
          poster: "/portfolio/posters/demo.jpg",
        },
      ],
    });
  });

  it("resolves a project without a logo or poster and does not mutate it", () => {
    const project = {
      id: "project-2",
      title: "Another project",
      tags: ["web"],
      media: [{ src: "media/site.png", type: "image" }],
      description: "Another description",
    };
    const originalProject = structuredClone(project);

    const resolved = resolveProjectAssets(project, "/portfolio/");

    expect(resolved).toEqual({
      ...project,
      media: [{ ...project.media[0], src: "/portfolio/media/site.png" }],
    });
    expect(project).toEqual(originalProject);
  });

  it("resolves figure sources and preserves figure metadata without mutating the project", () => {
    const project = {
      id: "project-3",
      title: "Figures project",
      figures: {
        eyebrow: "Selected work",
        title: "Figure title",
        items: [
          {
            src: "placeholders/a.svg",
            alt: "Placeholder figure",
            caption: "Figure caption",
            link: "https://example.com/figure",
          },
          {
            src: "https://example.com/image.svg",
            alt: "Remote figure",
          },
        ],
      },
    };
    const originalProject = structuredClone(project);

    const resolved = resolveProjectAssets(project, "/portfolio/");

    expect(resolved.figures).toEqual({
      ...project.figures,
      items: [
        {
          ...project.figures.items[0],
          src: "/portfolio/placeholders/a.svg",
        },
        project.figures.items[1],
      ],
    });
    expect(project).toEqual(originalProject);
  });

  it("resolves relative figure sources with the root base", () => {
    const project = {
      figures: {
        items: [{ src: "placeholders/a.svg" }],
      },
    };

    expect(resolveProjectAssets(project, "/").figures.items[0].src).toBe(
      "/placeholders/a.svg",
    );
  });
});
