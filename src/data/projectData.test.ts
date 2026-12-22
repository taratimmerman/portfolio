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

  it("parses all project detail sections without changing them", () => {
    const project = {
      ...minimalProject,
      stats: [{ value: "10k+", label: "Monthly users" }],
      architecture: {
        eyebrow: "Under the hood",
        title: "System architecture",
        intro: "How the pieces fit together.",
        columns: [
          [
            { label: "Browser", description: "Client app", variant: "default" },
            { label: "API", variant: "emphasis" },
          ],
          [{ label: "Database", variant: "interface" }],
        ],
        caption: "Request flow",
        decisions: [
          {
            title: "Typed contracts",
            description: "Keep the API contract explicit.",
            link: { label: "Read the docs", href: "https://example.com/docs" },
          },
        ],
        readMore: {
          label: "Explore more",
          links: [{ label: "Source", href: "https://example.com/source" }],
        },
      },
      figures: {
        eyebrow: "Screens",
        title: "Product details",
        items: [
          {
            type: "image",
            src: "a.JPG",
            alt: "Dashboard",
            caption: "Main dashboard",
          },
          {
            type: "video",
            src: "demo.mp4",
            poster: "poster.png",
            alt: "Gameplay reel",
            caption: "Live round",
          },
        ],
      },
      callToAction: {
        title: "Try it out",
        text: "Explore the project.",
        links: [
          {
            label: "Visit the site",
            href: "https://example.com",
            variant: "primary",
          },
        ],
      },
    };

    expect(parseProjectData(project)).toEqual(project);
  });

  it("accepts empty collections where the schema allows them", () => {
    const project = {
      ...minimalProject,
      stats: [],
      architecture: { title: "Architecture", columns: [], decisions: [] },
      figures: { title: "Figures", items: [] },
    };

    expect(parseProjectData(project)).toEqual(project);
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
          {
            type: "image",
            src: "photo.jpg",
            alt: "A photo",
            poster: "poster.jpg",
          },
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

  it.each([
    ["stats", "not-an-array", "stats"],
    ["stats", [null], "stats[0]"],
    ["stats", [{}], "stats[0].value"],
    ["stats", [{ value: " ", label: "Count" }], "stats[0].value"],
    ["stats", [{ value: "10", label: "" }], "stats[0].label"],
    ["architecture", null, "architecture"],
    ["architecture", { title: " " }, "architecture.title"],
    ["architecture", { title: "Title", eyebrow: "" }, "architecture.eyebrow"],
    ["architecture", { title: "Title", intro: " " }, "architecture.intro"],
    [
      "architecture",
      { title: "Title", columns: "invalid" },
      "architecture.columns",
    ],
    [
      "architecture",
      { title: "Title", columns: [[]] },
      "architecture.columns[0]",
    ],
    [
      "architecture",
      { title: "Title", columns: [[{}]] },
      "architecture.columns[0][0].label",
    ],
    [
      "architecture",
      { title: "Title", columns: [[null]] },
      "architecture.columns[0][0]",
    ],
    [
      "architecture",
      { title: "Title", columns: [[{ label: "Node", description: "" }]] },
      "architecture.columns[0][0].description",
    ],
    [
      "architecture",
      { title: "Title", columns: [[{ label: "Node", variant: "unknown" }]] },
      "architecture.columns[0][0].variant",
    ],
    [
      "architecture",
      { title: "Title", columns: [], caption: " " },
      "architecture.caption",
    ],
    [
      "architecture",
      { title: "Title", columns: [], decisions: "invalid" },
      "architecture.decisions",
    ],
    [
      "architecture",
      { title: "Title", columns: [], decisions: [null] },
      "architecture.decisions[0]",
    ],
    [
      "architecture",
      { title: "Title", columns: [], decisions: [{}] },
      "architecture.decisions[0].title",
    ],
    [
      "architecture",
      {
        title: "Title",
        columns: [],
        decisions: [{ title: "Choice", description: " " }],
      },
      "architecture.decisions[0].description",
    ],
    [
      "architecture",
      {
        title: "Title",
        columns: [],
        decisions: [
          { title: "Valid", description: "Valid" },
          { title: "Choice", description: "Valid", link: null },
        ],
      },
      "architecture.decisions[1].link",
    ],
    [
      "architecture",
      { title: "Title", columns: [], readMore: { label: "", links: [] } },
      "architecture.readMore.label",
    ],
    [
      "architecture",
      { title: "Title", columns: [], readMore: { label: "More", links: [] } },
      "architecture.readMore.links",
    ],
    [
      "architecture",
      {
        title: "Title",
        columns: [],
        readMore: {
          label: "More",
          links: [{ label: "Docs", href: "http://example.com" }],
        },
      },
      "architecture.readMore.links[0].href",
    ],
    ["figures", null, "figures"],
    ["figures", { title: "" }, "figures.title"],
    ["figures", { title: "Title", eyebrow: " " }, "figures.eyebrow"],
    ["figures", { title: "Title", items: "invalid" }, "figures.items"],
    ["figures", { title: "Title", items: [{}] }, "figures.items[0].type"],
    ["figures", { title: "Title", items: [null] }, "figures.items[0]"],
    [
      "figures",
      {
        title: "Title",
        items: [{ src: "a.mp4", alt: "Alt", caption: "Caption" }],
      },
      "figures.items[0].type",
    ],
    [
      "figures",
      { title: "Title", items: [{ src: "a", alt: "Alt", caption: "Caption" }] },
      "figures.items[0].type",
    ],
    [
      "figures",
      {
        title: "Title",
        items: [
          { type: "image", src: "bad-file", alt: "Alt", caption: "Caption" },
        ],
      },
      "figures.items[0].src",
    ],
    [
      "figures",
      {
        title: "Title",
        items: [
          { type: "video", src: "poster.png", alt: "Alt", caption: "Caption" },
        ],
      },
      "figures.items[0].src",
    ],
    [
      "figures",
      {
        title: "Title",
        items: [
          {
            type: "image",
            src: "a.jpg",
            poster: "poster.png",
            alt: "Alt",
            caption: "Caption",
          },
        ],
      },
      "figures.items[0].poster",
    ],
    [
      "figures",
      {
        title: "Title",
        items: [
          {
            type: "video",
            src: "clip.mp4",
            poster: "clip.mp4",
            alt: "Alt",
            caption: "Caption",
          },
        ],
      },
      "figures.items[0].poster",
    ],
    [
      "figures",
      {
        title: "Title",
        items: [{ type: "image", src: "a.jpg", alt: " ", caption: "Caption" }],
      },
      "figures.items[0].alt",
    ],
    [
      "figures",
      {
        title: "Title",
        items: [{ type: "image", src: "a.jpg", alt: "Alt", caption: "" }],
      },
      "figures.items[0].caption",
    ],
    ["callToAction", null, "callToAction"],
    [
      "callToAction",
      { title: "", text: "Text", links: [] },
      "callToAction.title",
    ],
    [
      "callToAction",
      { title: "Title", text: " ", links: [] },
      "callToAction.text",
    ],
    [
      "callToAction",
      { title: "Title", text: "Text", links: [] },
      "callToAction.links",
    ],
    [
      "callToAction",
      { title: "Title", text: "Text", links: [null] },
      "callToAction.links[0]",
    ],
    [
      "callToAction",
      { title: "Title", text: "Text", links: [{}] },
      "callToAction.links[0].label",
    ],
    [
      "callToAction",
      {
        title: "Title",
        text: "Text",
        links: [
          { label: " ", href: "https://example.com", variant: "primary" },
        ],
      },
      "callToAction.links[0].label",
    ],
    [
      "callToAction",
      {
        title: "Title",
        text: "Text",
        links: [
          { label: "Visit", href: "https://example.com", variant: "unknown" },
        ],
      },
      "callToAction.links[0].variant",
    ],
  ] as const)("rejects invalid %s details at %s", (section, value, path) => {
    expectPathError({ ...minimalProject, [section]: value }, path);
  });

  it.each([
    ["https://example.com/a?b=1", true],
    ["HTTPS://EXAMPLE.COM", true],
    ["http://example.com", false],
    ["javascript:alert(1)", false],
    ["data:text/html,x", false],
    ["//example.com", false],
    ["/relative", false],
    ["https://", false],
    [" https://example.com", false],
    ["https://example.com ", false],
  ])("validates secure absolute href %s", (href, valid) => {
    const project = {
      ...minimalProject,
      callToAction: {
        title: "Title",
        text: "Text",
        links: [{ label: "Visit", href, variant: "primary" }],
      },
    };

    if (valid) {
      expect(parseProjectData(project)).toEqual(project);
    } else {
      expectPathError(project, "callToAction.links[0].href");
    }
  });

  it("reports invalid hrefs from separate sections together", () => {
    const input = {
      ...minimalProject,
      architecture: {
        title: "Architecture",
        columns: [],
        decisions: [
          {
            title: "Choice",
            description: "Description",
            link: { label: "Details", href: "http://example.com" },
          },
        ],
      },
      callToAction: {
        title: "Title",
        text: "Text",
        links: [{ label: "Visit", href: " ", variant: "primary" }],
      },
    };

    try {
      parseProjectData(input);
      throw new Error("Expected parseProjectData to throw");
    } catch (error) {
      expect(error).toBeInstanceOf(Error);
      expect((error as Error).message).toContain(
        "architecture.decisions[0].link.href",
      );
      expect((error as Error).message).toContain("callToAction.links[0].href");
    }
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
