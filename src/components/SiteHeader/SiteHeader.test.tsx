import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { ROUTES } from "../../router/routePaths";
import { SiteHeader } from "./SiteHeader";

function renderHeader(variant?: "hero" | "compact") {
  return render(
    <MemoryRouter>
      <SiteHeader variant={variant} />
    </MemoryRouter>,
  );
}

describe("SiteHeader", () => {
  it("renders Tara Timmerman as a link to home in hero variant", () => {
    renderHeader("hero");

    const heading = screen.getByRole("heading", { name: "Tara Timmerman" });
    const link = screen.getByRole("link", { name: "Tara Timmerman" });

    expect(heading).toBeInTheDocument();
    expect(link).toHaveAttribute("href", ROUTES.home);
    expect(heading.closest("header")).toHaveClass("site-header--hero");
  });

  it("renders compact variant by default", () => {
    renderHeader();

    const link = screen.getByRole("link", { name: "Tara Timmerman" });
    expect(link).toHaveAttribute("href", ROUTES.home);
    expect(link.closest("header")).toHaveClass("site-header--compact");
  });
});
