import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import RockPaperScissorsTara from "./RockPaperScissorsTara";

describe("RockPaperScissorsTara", () => {
  it("renders the page heading, default project showcase, and project details", () => {
    render(<RockPaperScissorsTara />);

    expect(
      screen.getByRole("heading", { name: "Rock Paper Scissors Tara" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "Project Title" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "Architecture Title" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "Figures Title" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "Call to Action Title" }),
    ).toBeInTheDocument();
  });
});
