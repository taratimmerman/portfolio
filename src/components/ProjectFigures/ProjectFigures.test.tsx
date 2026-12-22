import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { FigureItem } from "../../data/projectData";
import ProjectFigures from "./ProjectFigures";

const items: FigureItem[] = [
  {
    type: "image",
    src: "/images/sketch.png",
    alt: "Initial sketch",
    caption: "Early concept sketch",
  },
  {
    type: "image",
    src: "/images/final.png",
    alt: "Finished design",
    caption: "Final implementation",
  },
];

describe("ProjectFigures", () => {
  it("renders images and captions in item order", () => {
    render(<ProjectFigures items={items} />);

    const list = screen.getByRole("list", { name: "Figures" });
    const figures = within(list).getAllByRole("figure");

    expect(within(list).getAllByRole("listitem")).toHaveLength(items.length);
    expect(figures).toHaveLength(items.length);

    figures.forEach((figure, index) => {
      const item = items[index];
      const image = within(figure).getByRole("img", { name: item.alt });

      expect(image).toHaveAttribute("src", item.src);
      expect(image).toHaveAttribute("loading", "lazy");
      expect(image).toHaveAttribute("decoding", "async");
      expect(within(figure).getByText(item.caption)).toBeInTheDocument();
    });
  });

  it("renders nothing when there are no items", () => {
    const { container } = render(<ProjectFigures items={[]} />);

    expect(container).toBeEmptyDOMElement();
  });

  it("renders one figure for one item", () => {
    render(<ProjectFigures items={[items[0]]} />);

    expect(screen.getAllByRole("figure")).toHaveLength(1);
    expect(
      screen.getByRole("img", { name: "Initial sketch" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Early concept sketch")).toBeInTheDocument();
  });
});
