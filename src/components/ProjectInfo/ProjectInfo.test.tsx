import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProjectInfo from "./ProjectInfo";

describe("ProjectInfo", () => {
  it("renders the title as a level-two heading and the description as text", () => {
    const { container } = render(
      <ProjectInfo
        title="Project title"
        description="A <em>plain-text</em> description"
        releaseDate="2026-12-20"
      />,
    );

    expect(
      screen.getByRole("heading", { level: 2, name: "Project title" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("A <em>plain-text</em> description"),
    ).toBeInTheDocument();
    expect(container.querySelector("em")).not.toBeInTheDocument();
  });

  it("renders the release date as a time element", () => {
    render(
      <ProjectInfo
        title="Project title"
        description="A description"
        releaseDate="2026-12-20"
      />,
    );

    expect(screen.getByText("Release date")).toBeInTheDocument();
    expect(screen.getByText("Dec 20th, 2026", { selector: "time" })).toHaveAttribute(
      "datetime",
      "2026-12-20",
    );
  });

  it("applies titleId to the heading", () => {
    render(
      <ProjectInfo
        title="Project title"
        description="A description"
        releaseDate="2026-12-20"
        titleId="project-title"
      />,
    );

    expect(
      screen.getByRole("heading", { level: 2, name: "Project title" }),
    ).toHaveAttribute("id", "project-title");
  });
});
