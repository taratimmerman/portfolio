import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import RockPaperScissorsTara from "./RockPaperScissorsTara";

describe("RockPaperScissorsTara", () => {
  it("renders the page heading and default project showcase", () => {
    render(<RockPaperScissorsTara />);

    expect(
      screen.getByRole("heading", { name: "Rock Paper Scissors Tara" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "Project Title" }),
    ).toBeInTheDocument();
  });
});
