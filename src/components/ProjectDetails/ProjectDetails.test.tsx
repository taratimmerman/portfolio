import { render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { placeholderProject } from "../../data/placeholderProject";
import type { ProjectData } from "../../data/projectData";
import ProjectDetails from "./ProjectDetails";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("ProjectDetails", () => {
  it("renders all placeholder sections in document order", () => {
    render(<ProjectDetails />);

    expect(
      screen.getByRole("region", { name: "Project at a glance" }),
    ).toBeInTheDocument();
    const architecture = screen.getByRole("region", {
      name: "Architecture Title",
    });
    const figures = screen.getByRole("region", { name: "Figures Title" });
    const callToAction = screen.getByRole("region", {
      name: "Call to Action Title",
    });

    expect(
      within(architecture).getByRole("list", { name: "Design decisions" }),
    ).toBeInTheDocument();
    expect(
      within(architecture).getByText("Further reading:"),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "Project at a glance" })
        .compareDocumentPosition(architecture) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      architecture.compareDocumentPosition(figures) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      figures.compareDocumentPosition(callToAction) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it("renders only stats when that is the only defined section", () => {
    const project: ProjectData = {
      ...placeholderProject,
      architecture: undefined,
      figures: undefined,
      callToAction: undefined,
    };

    render(<ProjectDetails project={project} />);

    expect(
      screen.getByRole("region", { name: "Project at a glance" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Architecture Title" })).toBeNull();
    expect(screen.queryByRole("region", { name: "Figures Title" })).toBeNull();
    expect(screen.queryByRole("region", { name: "Call to Action Title" })).toBeNull();
  });

  it("renders nothing when the project defines none of these sections", () => {
    const project: ProjectData = {
      ...placeholderProject,
      stats: undefined,
      architecture: undefined,
      figures: undefined,
      callToAction: undefined,
    };
    const { container } = render(<ProjectDetails project={project} />);

    expect(container).toBeEmptyDOMElement();
  });

  it("resolves figure image sources against the configured base URL", () => {
    vi.stubEnv("BASE_URL", "/portfolio/");
    render(<ProjectDetails />);

    const images = screen.getAllByRole("img");
    expect(images.length).toBeGreaterThan(0);
    for (const image of images) {
      expect(image.getAttribute("src")).toMatch(
        /^\/portfolio\/placeholders\//,
      );
    }
  });

  it("renders only the diagram when decisions and related links are absent", () => {
    const project: ProjectData = {
      ...placeholderProject,
      architecture: {
        ...placeholderProject.architecture!,
        decisions: undefined,
        readMore: undefined,
      },
      stats: undefined,
      figures: undefined,
      callToAction: undefined,
    };

    const { container } = render(<ProjectDetails project={project} />);
    const architecture = screen.getByRole("region", {
      name: "Architecture Title",
    });

    expect(
      within(architecture).getByRole("figure"),
    ).toBeInTheDocument();
    expect(
      within(architecture).queryByRole("list", { name: "Design decisions" }),
    ).toBeNull();
    expect(
      container.querySelector(".project-related-links"),
    ).toBeNull();
  });
});
