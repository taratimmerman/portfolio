import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProjectDecisions from "./ProjectDecisions";

describe("ProjectDecisions", () => {
  it("renders decisions in order in a list named Design decisions", () => {
    render(
      <ProjectDecisions
        decisions={[
          {
            title: "Typed contracts",
            description: "Keep API boundaries explicit.",
            link: { label: "Read the write-up", href: "https://example.com/contracts" },
          },
          {
            title: "Incremental delivery",
            description: "Ship useful slices as they are ready.",
          },
        ]}
      />,
    );

    const list = screen.getByRole("list", { name: "Design decisions" });
    const headings = within(list).getAllByRole("heading", { level: 3 });

    expect(headings.map((heading) => heading.textContent)).toEqual([
      "Typed contracts",
      "Incremental delivery",
    ]);
    expect(within(list).getAllByRole("listitem")).toHaveLength(2);
    expect(within(list).getByText("Keep API boundaries explicit.")).toBeInTheDocument();
    expect(
      within(list).getByRole("link", { name: /Read the write-up/ }),
    ).toHaveAttribute("href", "https://example.com/contracts");
    expect(within(list).getAllByRole("link")).toHaveLength(1);
  });

  it("renders no container when there are no decisions", () => {
    const { container } = render(<ProjectDecisions decisions={[]} />);

    expect(container).toBeEmptyDOMElement();
    expect(screen.queryByRole("list", { name: "Design decisions" })).toBeNull();
  });
});
