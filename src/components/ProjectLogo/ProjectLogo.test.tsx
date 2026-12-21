import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProjectLogo from "./ProjectLogo";

describe("ProjectLogo", () => {
  it("renders the logo image with the provided source and alt text", () => {
    render(<ProjectLogo src="/images/project-logo.png" alt="Project logo" />);

    expect(screen.getByRole("img", { name: "Project logo" })).toHaveAttribute(
      "src",
      "/images/project-logo.png",
    );
    expect(screen.getByRole("img", { name: "Project logo" })).toHaveAttribute(
      "decoding",
      "async",
    );
  });
});
