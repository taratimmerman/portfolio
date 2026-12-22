import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectLink } from "./ProjectLink";

describe("ProjectLink", () => {
  it("renders an accessible external link", () => {
    const href = "https://example.com/project?ref=portfolio";

    render(<ProjectLink href={href}>Read more</ProjectLink>);

    const link = screen.getByRole("link", {
      name: "Read more (opens in a new tab)",
    });

    expect(link).toHaveAttribute("href", href);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link).toHaveClass("project-link");
  });

  it("adds a custom class alongside the base class", () => {
    render(
      <ProjectLink href="https://example.com" className="project-button">
        Read more
      </ProjectLink>,
    );

    expect(screen.getByRole("link")).toHaveClass(
      "project-link",
      "project-button",
    );
  });
});
