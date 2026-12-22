import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import RockPaperScissorsTara from "./RockPaperScissorsTara";

describe("RockPaperScissorsTara", () => {
  it("renders the page heading, default project showcase, and project details", () => {
    render(<RockPaperScissorsTara />);

    expect(
      screen.getByRole("region", { name: "Rock Paper Scissors Tara" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "Everything crosses an interface" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "A culminating project at the end of this course" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "See it for yourself" }),
    ).toBeInTheDocument();
  });
});
