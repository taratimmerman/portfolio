import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { routes } from "../../router/routes";
import NotFound from "./NotFound";

describe("NotFound", () => {
  it("renders a heading and a link back to the homepage", () => {
    const router = createMemoryRouter([{ path: "*", element: <NotFound /> }], {
      initialEntries: ["/does-not-exist"],
    });
    render(<RouterProvider router={router} />);

    expect(
      screen.getByRole("heading", { name: "Page not found" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Back to homepage" }),
    ).toBeInTheDocument();
  });

  it("includes the router basename in the homepage link", () => {
    const router = createMemoryRouter(routes, {
      basename: "/portfolio",
      initialEntries: ["/portfolio/nope"],
    });
    render(<RouterProvider router={router} />);

    expect(
      screen.getByRole("link", { name: "Back to homepage" }),
    ).toHaveAttribute("href", "/portfolio/");
  });

  it("navigates to the homepage when the link is clicked", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/does-not-exist"],
    });
    render(<RouterProvider router={router} />);

    await userEvent.click(
      screen.getByRole("link", { name: "Back to homepage" }),
    );

    expect(
      screen.getByRole("heading", { name: "Tara Timmerman" }),
    ).toBeInTheDocument();
  });
});
