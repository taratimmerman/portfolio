import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { CallToActionLink } from "../../data/projectData";
import ProjectCallToAction from "./ProjectCallToAction";

const links: CallToActionLink[] = [
  {
    label: "Read the case study",
    href: "https://example.com/case-study",
    variant: "primary",
  },
  {
    label: "View the source",
    href: "https://example.com/source",
    variant: "secondary",
  },
  {
    label: "Get in touch",
    href: "https://example.com/contact",
    variant: "tertiary",
  },
];

describe("ProjectCallToAction", () => {
  it("renders a region named by its level-two title", () => {
    render(
      <ProjectCallToAction
        title="Continue exploring"
        text="Discover more about this project."
        links={links}
      />,
    );

    const region = screen.getByRole("region", { name: "Continue exploring" });
    expect(
      within(region).getByRole("heading", {
        level: 2,
        name: "Continue exploring",
      }),
    ).toBeInTheDocument();
    expect(
      within(region).getByText("Discover more about this project."),
    ).toBeInTheDocument();
  });

  it("renders links in order with their hrefs, new-tab hints, and variants", () => {
    render(
      <ProjectCallToAction title="Continue exploring" text="More to explore." links={links} />,
    );

    const list = screen.getByRole("list");
    const renderedLinks = within(list).getAllByRole("link");

    expect(renderedLinks.map((link) => link.getAttribute("href"))).toEqual(
      links.map((link) => link.href),
    );
    links.forEach((link) => {
      const renderedLink = screen.getByRole("link", {
        name: `${link.label} (opens in a new tab)`,
      });

      expect(renderedLink).toHaveClass(
        `project-call-to-action__link--${link.variant}`,
      );
    });
  });

  it("renders nothing when links are empty", () => {
    const { container } = render(
      <ProjectCallToAction
        title="Continue exploring"
        text="More to explore."
        links={[]}
      />,
    );

    expect(container).toBeEmptyDOMElement();
  });
});
