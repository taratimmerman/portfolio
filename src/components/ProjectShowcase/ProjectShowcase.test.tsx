import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ProjectData } from "../../data/projectData";
import ProjectShowcase from "./ProjectShowcase";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("ProjectShowcase", () => {
  it("renders the placeholder project details and gallery", () => {
    render(<ProjectShowcase />);

    const region = screen.getByRole("region", { name: "Project Title" });
    expect(region).toBeInTheDocument();
    expect(
      within(region).getByRole("img", { name: "Placeholder project logo" }),
    ).toBeInTheDocument();
    expect(within(region).getByText("1 / 7")).toBeInTheDocument();
    expect(
      within(region).getByRole("list", { name: "Media thumbnails" }),
    ).toBeInTheDocument();

    const tags = within(
      within(region).getByRole("list", { name: "Project tags" }),
    ).getAllByRole("listitem");
    expect(tags.map((tag) => tag.textContent)).toEqual([
      "Web Dev",
      "Front End",
      "TypeScript",
    ]);
  });

  it("renders a custom title and its media count", () => {
    const project: ProjectData = {
      id: "custom-project",
      title: "Custom Project",
      description: "A custom project description.",
      releaseDate: "2026-12-20",
      media: [
        { type: "image", src: "custom/first.png", alt: "First custom image" },
        { type: "image", src: "custom/second.png", alt: "Second custom image" },
      ],
      tags: ["Custom"],
    };

    render(<ProjectShowcase project={project} />);

    expect(
      screen.getByRole("region", { name: "Custom Project" }),
    ).toBeInTheDocument();
    expect(screen.getByText("1 / 2")).toBeInTheDocument();
  });

  it("resets the gallery when rendering a different project id", () => {
    const project: ProjectData = {
      id: "first-project",
      title: "First Project",
      description: "First project description.",
      releaseDate: "2026-12-20",
      media: [
        { type: "image", src: "first/one.png", alt: "First image" },
        { type: "image", src: "first/two.png", alt: "Second image" },
        { type: "image", src: "first/three.png", alt: "Third image" },
      ],
      tags: [],
    };
    const { rerender } = render(<ProjectShowcase project={project} />);

    fireEvent.click(screen.getByRole("button", { name: "Next media" }));
    expect(screen.getByText("2 / 3")).toBeInTheDocument();

    rerender(
      <ProjectShowcase
        project={{
          ...project,
          id: "second-project",
          title: "Second Project",
          media: project.media.slice(0, 2),
        }}
      />,
    );

    expect(screen.getByText("1 / 2")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "First image" })).toBeInTheDocument();
  });

  it("resolves placeholder image sources against the configured base URL", () => {
    vi.stubEnv("BASE_URL", "/portfolio/");
    render(<ProjectShowcase />);

    const images = screen.getAllByRole("img");
    expect(images.length).toBeGreaterThan(0);
    for (const image of images) {
      expect(image.getAttribute("src")).toMatch(
        /^\/portfolio\/placeholders\//,
      );
    }
  });

  it("places the gallery before the details column", () => {
    const { container } = render(<ProjectShowcase />);
    const gallery = container.querySelector(".media-gallery");
    const details = container.querySelector(".project-showcase__details");

    expect(gallery).not.toBeNull();
    expect(details).not.toBeNull();
    expect(
      gallery!.compareDocumentPosition(details!) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it("renders a project without a logo, tags, or media", () => {
    const project: ProjectData = {
      id: "empty-project",
      title: "Empty Project",
      description: "Nothing to show yet.",
      releaseDate: "2026-12-20",
      media: [],
      tags: [],
    };

    expect(() => render(<ProjectShowcase project={project} />)).not.toThrow();
    expect(
      screen.getByRole("region", { name: "Empty Project" }),
    ).toBeInTheDocument();
    expect(screen.getByText("No media available")).toBeInTheDocument();
    expect(screen.queryByRole("img", { name: /logo/i })).toBeNull();
    expect(screen.queryByRole("list", { name: "Project tags" })).toBeNull();
  });
});
