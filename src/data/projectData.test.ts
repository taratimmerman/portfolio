import { describe, expect, it } from "vitest";
import { parseProjectData } from "./projectData";

const minimalProject = {
  id: "portfolio",
  title: "Portfolio",
  description: "A personal portfolio.",
  releaseDate: "2026-02-28",
  media: [],
  tags: [],
};

const fullProject = {
  id: "rock-paper-scissors",
  title: "Rock Paper Scissors Tara",
  description: "A fun game.",
  releaseDate: "2028-02-29",
  logo: { src: "/images/logo.SVG?v=2", alt: "Project logo" },
  media: [
    { type: "image", src: "/images/photo.JPG", alt: "A photo" },
    {
      type: "video",
      src: "/videos/demo.MP4#t=1",
      alt: "A demo",
      poster: "/images/poster.webp",
    },
  ],
  tags: ["Web Dev", "React"],
};

function expectPathError(input: unknown, path: string) {
  try {
    parseProjectData(input);
    throw new Error("Expected parseProjectData to throw");
  } catch (error) {
    expect(error).toBeInstanceOf(Error);
    expect((error as Error).message).toContain(path);
  }
}

describe("parseProjectData", () => {
  it("parses a minimal valid project without changing it", () => {
    expect(parseProjectData(minimalProject)).toEqual(minimalProject);
  });

  it("parses a full valid project without changing it", () => {
    expect(parseProjectData(fullProject)).toEqual(fullProject);
  });

  it.each([null, [], "x"])("rejects a non-object project: %s", (input) => {
    expect(() => parseProjectData(input)).toThrow(Error);
  });

  it.each([
    ["id", ""],
    ["id", "Not-a-slug"],
    ["title", "  "],
    ["description", ""],
    ["releaseDate", "2026-02-29"],
    ["releaseDate", "2026-13-01"],
    ["releaseDate", "2026-1-5"],
    ["tags", "not-an-array"],
    ["tags[0]", ""],
    ["tags[0]", "  "],
    ["media", "not-an-array"],
    ["media[0].type", "audio"],
    ["media[0].alt", " "],
    ["media[0].src", "photo"],
    ["media[0].src", "clip.mp4"],
    ["media[0].poster", "poster.mp4"],
    ["media[0].poster", "poster"],
    ["media[0].poster", ""],
    ["logo.src", "logo"],
    ["logo.alt", ""],
  ])("rejects invalid %s", (path, value) => {
    let input: Record<string, unknown> = { ...minimalProject };

    if (path === "media") {
      input = { ...input, media: value };
    } else if (path === "tags") {
      input = { ...input, tags: value };
    } else if (path.startsWith("media[0].")) {
      const property = path.slice("media[0].".length);
      const type = property === "poster" ? "video" : "image";
      input = {
        ...input,
        media: [
          {
            type,
            src: type === "video" ? "valid.mp4" : "valid.jpg",
            alt: "Valid alt",
            [property]: value,
          },
        ],
      };
    } else if (path.startsWith("tags")) {
      input = { ...input, tags: [value] };
    } else if (path.startsWith("logo.")) {
      input = {
        ...input,
        logo: { src: "valid.jpg", alt: "Valid alt", [path.slice(5)]: value },
      };
    } else {
      input = { ...input, [path]: value };
    }

    expectPathError(input, path);
  });

  it.each(["2026-02-28", "2028-02-29"])(
    "accepts the real calendar date %s",
    (releaseDate) => {
      expect(
        parseProjectData({ ...minimalProject, releaseDate }).releaseDate,
      ).toBe(releaseDate);
    },
  );

  it.each([
    ["image", "photo.JPG"],
    ["image", "photo.jpg?v=2"],
    ["video", "clip.mp4"],
  ] as const)("accepts %s media source %s", (type, src) => {
    const project = {
      ...minimalProject,
      media: [{ type, src, alt: "Valid alt" }],
    };

    expect(parseProjectData(project)).toEqual(project);
  });

  it("rejects case-insensitive duplicate tags", () => {
    expectPathError(
      { ...minimalProject, tags: ["Web Dev", "web dev"] },
      "tags[1]",
    );
  });

  it("rejects a poster on image media", () => {
    expectPathError(
      {
        ...minimalProject,
        media: [
          { type: "image", src: "photo.jpg", alt: "A photo", poster: "poster.jpg" },
        ],
      },
      "media[0].poster",
    );
  });

  it("rejects an image extension for video media", () => {
    expectPathError(
      {
        ...minimalProject,
        media: [{ type: "video", src: "pic.gif", alt: "A video" }],
      },
      "media[0].src",
    );
  });

  it("reports all invalid fields in one error", () => {
    try {
      parseProjectData({
        ...minimalProject,
        id: "Bad Slug",
        media: [{ type: "image", src: "photo", alt: "" }],
      });
      throw new Error("Expected parseProjectData to throw");
    } catch (error) {
      expect(error).toBeInstanceOf(Error);
      expect((error as Error).message).toContain("id");
      expect((error as Error).message).toContain("media[0].src");
      expect((error as Error).message).toContain("media[0].alt");
    }
  });

  it("ignores unknown extra fields", () => {
    const project = { ...minimalProject, extra: "ignored" };

    expect(parseProjectData(project)).toEqual(project);
  });
});
