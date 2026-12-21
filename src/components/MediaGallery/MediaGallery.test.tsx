import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { MediaItem } from "../../data/projectData";
import MediaGallery from "./MediaGallery";

const items: MediaItem[] = [
  { type: "image", src: "/images/first.png", alt: "First image" },
  { type: "image", src: "/images/second.png", alt: "Second image" },
  { type: "image", src: "/images/third.png", alt: "Third image" },
];

describe("MediaGallery", () => {
  it("starts at the first item and navigates through the items with wrap-around", () => {
    render(<MediaGallery items={items} />);

    expect(screen.getByText("1 / 3")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "First image" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Next media" }));
    expect(screen.getByText("2 / 3")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Second image" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Next media" }));
    fireEvent.click(screen.getByRole("button", { name: "Next media" }));
    expect(screen.getByText("1 / 3")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "First image" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Previous media" }));
    expect(screen.getByText("3 / 3")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Third image" })).toBeInTheDocument();
  });

  it("selects a thumbnail and updates the current item", () => {
    render(<MediaGallery items={items} />);

    const thirdThumbnail = screen.getByRole("button", {
      name: "Show media 3: Third image",
    });
    fireEvent.click(thirdThumbnail);

    expect(screen.getByText("3 / 3")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Third image" })).toBeInTheDocument();
    expect(thirdThumbnail).toHaveAttribute("aria-current", "true");
    expect(
      screen.getByRole("button", { name: "Show media 1: First image" }),
    ).not.toHaveAttribute("aria-current");
  });

  it("navigates with ArrowRight when the viewer is focused", () => {
    const { container } = render(<MediaGallery items={items} />);
    const viewer = container.querySelector<HTMLDivElement>(".media-viewer");

    viewer?.focus();
    fireEvent.keyDown(viewer!, { key: "ArrowRight" });

    expect(screen.getByText("2 / 3")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Second image" })).toBeInTheDocument();
  });

  it("omits thumbnails and navigation buttons for a single item", () => {
    render(<MediaGallery items={[items[0]]} />);

    expect(screen.getByRole("img", { name: "First image" })).toBeInTheDocument();
    expect(screen.queryByRole("list", { name: "Media thumbnails" })).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("shows an empty 16:9 frame without buttons when there are no items", () => {
    const { container } = render(<MediaGallery items={[]} />);
    const frame = screen.getByText("No media available");

    expect(frame).toBeInTheDocument();
    expect(frame.closest(".media-gallery__empty")).toBeInTheDocument();
    expect(container.querySelector("button")).toBeNull();
  });
});
