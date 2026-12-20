import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./Home";

describe("Home", () => {
  it("renders the name as the page heading", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { name: "Tara Timmerman" }),
    ).toBeInTheDocument();
  });

  it("links to LinkedIn and GitHub", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      "https://linkedin.com/in/tara-timmerman",
    );
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/taratimmerman",
    );
  });

  it("opens external links safely in a new tab", () => {
    render(<Home />);
    for (const link of screen.getAllByRole("link")) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  it("does not link to the Rock Paper Scissors Tara page", () => {
    render(<Home />);
    expect(
      screen.getAllByRole("link").some(
        (link) => link.getAttribute("href") === "/rock-paper-scissors-tara",
      ),
    ).toBe(false);
  });
});
