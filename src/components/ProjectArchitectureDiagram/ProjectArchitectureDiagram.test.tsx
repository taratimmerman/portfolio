import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProjectArchitectureDiagram from "./ProjectArchitectureDiagram";

describe("ProjectArchitectureDiagram", () => {
  it("renders every node label and a two-node column as one list with two items", () => {
    render(
      <ProjectArchitectureDiagram
        columns={[
          [
            { label: "Presentation", description: "React components" },
            { label: "State", description: "Local application state" },
          ],
        ]}
      />,
    );

    expect(screen.getByText("Presentation")).toBeInTheDocument();
    expect(screen.getByText("React components")).toBeInTheDocument();
    expect(screen.getByText("State")).toBeInTheDocument();
    expect(screen.getByText("Local application state")).toBeInTheDocument();

    const lists = screen.getAllByRole("list");
    expect(lists).toHaveLength(1);
    expect(within(lists[0]).getAllByRole("listitem")).toHaveLength(2);
  });

  it("renders one list for each column", () => {
    const { container } = render(
      <ProjectArchitectureDiagram
        columns={[
          [{ label: "Client" }],
          [{ label: "Server" }],
          [{ label: "Storage" }],
        ]}
      />,
    );

    expect(container.querySelectorAll("figure > div > ul")).toHaveLength(3);
  });

  it("renders the caption in a figcaption only when given", () => {
    const { rerender } = render(
      <ProjectArchitectureDiagram
        columns={[[{ label: "Client" }]]}
        caption="System architecture"
      />,
    );

    expect(screen.getByText("System architecture").tagName).toBe("FIGCAPTION");

    rerender(<ProjectArchitectureDiagram columns={[[{ label: "Client" }]]} />);
    expect(screen.queryByText("System architecture")).not.toBeInTheDocument();
  });

  it("renders nothing when columns are empty", () => {
    const { container } = render(<ProjectArchitectureDiagram columns={[]} />);

    expect(container).toBeEmptyDOMElement();
  });

  it("reflects a node variant in a modifier class", () => {
    const { container } = render(
      <ProjectArchitectureDiagram
        columns={[
          [
            { label: "Default" },
            { label: "Important", variant: "emphasis" },
            { label: "Boundary", variant: "interface" },
          ],
        ]}
      />,
    );

    expect(
      container.querySelector(".project-architecture-diagram__node--default"),
    ).not.toBeNull();
    expect(
      container.querySelector(".project-architecture-diagram__node--emphasis"),
    ).not.toBeNull();
    expect(
      container.querySelector(
        ".project-architecture-diagram__node--interface",
      ),
    ).not.toBeNull();
  });

});
