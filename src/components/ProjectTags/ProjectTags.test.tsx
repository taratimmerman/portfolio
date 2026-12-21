import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProjectTags from "./ProjectTags";

describe("ProjectTags", () => {
  it("renders tags in order in a list named Project tags", () => {
    render(<ProjectTags tags={["React", "TypeScript", "Vite"]} />);

    const list = screen.getByRole("list", { name: "Project tags" });
    const items = within(list).getAllByRole("listitem");

    expect(items).toHaveLength(3);
    expect(items.map((item) => item.textContent)).toEqual([
      "React",
      "TypeScript",
      "Vite",
    ]);
  });

  it("renders no container when there are no tags", () => {
    const { container } = render(<ProjectTags tags={[]} />);

    expect(container).toBeEmptyDOMElement();
    expect(screen.queryByRole("list", { name: "Project tags" })).toBeNull();
  });

  it("renders a single tag as one list item", () => {
    render(<ProjectTags tags={["React"]} />);

    expect(
      within(screen.getByRole("list", { name: "Project tags" })).getAllByRole(
        "listitem",
      ),
    ).toHaveLength(1);
  });
});
