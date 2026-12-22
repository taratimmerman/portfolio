import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProjectRelatedLinks from "./ProjectRelatedLinks";

describe("ProjectRelatedLinks", () => {
  it("renders the label and links in order", () => {
    render(
      <ProjectRelatedLinks
        label="Further reading"
        links={[
          { label: "First article", href: "https://example.com/first" },
          { label: "Second article", href: "https://example.com/second" },
          { label: "Third article", href: "https://example.com/third" },
        ]}
      />,
    );

    expect(screen.getByText("Further reading")).toBeInTheDocument();
    const list = screen.getByRole("list");
    const links = within(list).getAllByRole("link");

    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "https://example.com/first",
      "https://example.com/second",
      "https://example.com/third",
    ]);
  });

  it("renders nothing when links are empty", () => {
    const { container } = render(
      <ProjectRelatedLinks label="Further reading" links={[]} />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it("includes the new-tab hint on every link", () => {
    render(
      <ProjectRelatedLinks
        label="Further reading"
        links={[
          { label: "First article", href: "https://example.com/first" },
          { label: "Second article", href: "https://example.com/second" },
        ]}
      />,
    );

    expect(
      screen.getByRole("link", {
        name: "First article (opens in a new tab)",
      }),
    ).toHaveAttribute("href", "https://example.com/first");
    expect(
      screen.getByRole("link", {
        name: "Second article (opens in a new tab)",
      }),
    ).toHaveAttribute("href", "https://example.com/second");
  });
});
