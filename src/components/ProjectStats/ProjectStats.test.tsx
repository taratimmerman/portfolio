import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProjectStats from "./ProjectStats";

describe("ProjectStats", () => {
  it("renders stats in order in a region named Project at a glance", () => {
    render(
      <ProjectStats
        stats={[
          { value: "10k+", label: "Monthly users" },
          { value: "99.9%", label: "Uptime" },
          { value: "GitHub Actions", label: "Deployment" },
          { value: "4", label: "Contributors" },
        ]}
      />,
    );

    const region = screen.getByRole("region", {
      name: "Project at a glance",
    });
    const items = within(region).getAllByRole("term");

    expect(items).toHaveLength(4);
    expect(items.map((item) => item.textContent)).toEqual([
      "Monthly users",
      "Uptime",
      "Deployment",
      "Contributors",
    ]);

    const values = within(region).getAllByRole("definition");
    expect(values).toHaveLength(4);
    expect(values.map((item) => item.textContent)).toEqual([
      "10k+",
      "99.9%",
      "GitHub Actions",
      "4",
    ]);
  });

  it("renders no container when there are no stats", () => {
    const { container } = render(<ProjectStats stats={[]} />);

    expect(container).toBeEmptyDOMElement();
    expect(
      screen.queryByRole("region", { name: "Project at a glance" }),
    ).toBeNull();
  });

  it("renders a single stat as one term and definition", () => {
    render(
      <ProjectStats stats={[{ value: "4", label: "Contributors" }]} />,
    );

    const region = screen.getByRole("region", {
      name: "Project at a glance",
    });

    expect(within(region).getAllByRole("term")).toHaveLength(1);
    expect(within(region).getAllByRole("definition")).toHaveLength(1);
  });
});
