import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { routes } from "./routes";

describe("routes", () => {
  it("renders the homepage", () => {
    const router = createMemoryRouter(routes, { initialEntries: ["/"] });
    render(<RouterProvider router={router} />);

    expect(
      screen.getByRole("heading", { name: "Tara Timmerman" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "LinkedIn" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "GitHub" })).toBeInTheDocument();
  });

  it("renders the Rock Paper Scissors Tara page", () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/rock-paper-scissors-tara"],
    });
    render(<RouterProvider router={router} />);

    expect(
      screen.getByRole("heading", { name: "Rock Paper Scissors Tara" }),
    ).toBeInTheDocument();
  });

  it("renders the not-found page for an unknown route", () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/does-not-exist"],
    });
    render(<RouterProvider router={router} />);

    expect(
      screen.getByRole("heading", { name: "Page not found" }),
    ).toBeInTheDocument();
  });
});
