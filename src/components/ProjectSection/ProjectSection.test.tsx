import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProjectSection from "./ProjectSection";

describe("ProjectSection", () => {
  it("renders a region named by its level-two title and includes its children", () => {
    render(
      <ProjectSection title="Project details">
        <p>Section content</p>
      </ProjectSection>,
    );

    const region = screen.getByRole("region", { name: "Project details" });

    expect(
      within(region).getByRole("heading", {
        level: 2,
        name: "Project details",
      }),
    ).toBeInTheDocument();
    expect(within(region).getByText("Section content")).toBeInTheDocument();
  });

  it("renders the eyebrow and intro when provided", () => {
    render(
      <ProjectSection
        title="Project details"
        eyebrow="Selected work"
        intro="A short introduction."
      />,
    );

    expect(screen.getByText("Selected work")).toBeInTheDocument();
    expect(screen.getByText("A short introduction.")).toBeInTheDocument();
  });

  it("omits the eyebrow and intro when not provided", () => {
    const { container } = render(<ProjectSection title="Project details" />);

    expect(container.querySelector(".project-section__eyebrow")).toBeNull();
    expect(container.querySelector(".project-section__intro")).toBeNull();
  });
});
