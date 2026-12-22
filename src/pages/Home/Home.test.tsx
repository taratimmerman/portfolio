import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./Home";

describe("Home", () => {
  it("renders no page-specific content yet", () => {
    const { container } = render(<Home />);
    expect(container).toBeEmptyDOMElement();
  });

  it("does not link to the Rock Paper Scissors Tara page", () => {
    render(<Home />);
    expect(
      screen
        .queryAllByRole("link")
        .some(
          (link) => link.getAttribute("href") === "/rock-paper-scissors-tara",
        ),
    ).toBe(false);
  });
});
