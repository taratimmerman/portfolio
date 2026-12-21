import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { MediaItem } from "../../data/projectData";
import MediaThumbnails from "./MediaThumbnails";

const items: MediaItem[] = [
  { type: "image", src: "/images/portrait.png", alt: "Portrait" },
  {
    type: "video",
    src: "/videos/demo.mp4",
    poster: "/images/demo-poster.png",
    alt: "Demo video",
  },
  { type: "video", src: "/videos/clip.mp4", alt: "Video without poster" },
];

describe("MediaThumbnails", () => {
  it("renders a button for every item with its expected accessible name", () => {
    render(<MediaThumbnails items={items} activeIndex={0} onSelect={vi.fn()} />);

    expect(
      screen.getByRole("list", { name: "Media thumbnails" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Show media 1: Portrait" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Show media 2: Demo video" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: "Show media 3: Video without poster",
      }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(items.length);
  });

  it("marks only the active thumbnail as current", () => {
    render(<MediaThumbnails items={items} activeIndex={1} onSelect={vi.fn()} />);

    expect(
      screen.getByRole("button", { name: "Show media 2: Demo video" }),
    ).toHaveAttribute("aria-current", "true");
    expect(
      screen.getByRole("button", { name: "Show media 1: Portrait" }),
    ).not.toHaveAttribute("aria-current");
    expect(
      screen.getByRole("button", {
        name: "Show media 3: Video without poster",
      }),
    ).not.toHaveAttribute("aria-current");
  });

  it("selects an item when its thumbnail is clicked", () => {
    const onSelect = vi.fn();
    render(<MediaThumbnails items={items} activeIndex={0} onSelect={onSelect} />);

    fireEvent.click(screen.getByRole("button", { name: "Show media 2: Demo video" }));

    expect(onSelect).toHaveBeenCalledOnce();
    expect(onSelect).toHaveBeenCalledWith(1);
  });

  it("selects a thumbnail with Enter when it is focused", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<MediaThumbnails items={items} activeIndex={0} onSelect={onSelect} />);

    await user.tab();
    expect(
      screen.getByRole("button", { name: "Show media 1: Portrait" }),
    ).toHaveFocus();
    await user.keyboard("{Enter}");

    expect(onSelect).toHaveBeenCalledWith(0);
  });

  it("uses the image source and video poster for image thumbnails", () => {
    const { container } = render(
      <MediaThumbnails items={items} activeIndex={0} onSelect={vi.fn()} />,
    );
    const images = container.querySelectorAll("img");

    expect(images).toHaveLength(2);
    expect(images[0]).toHaveAttribute("src", "/images/portrait.png");
    expect(images[0]).toHaveAttribute("alt", "");
    expect(images[0]).toHaveAttribute("loading", "lazy");
    expect(images[1]).toHaveAttribute("src", "/images/demo-poster.png");
    expect(images[1]).toHaveAttribute("alt", "");
    expect(images[1]).toHaveAttribute("loading", "lazy");
  });

  it("shows a play glyph for a video without a poster", () => {
    const { container } = render(
      <MediaThumbnails items={items} activeIndex={0} onSelect={vi.fn()} />,
    );

    expect(
      container.querySelector(".media-thumbnails__play-glyph"),
    ).toBeInTheDocument();
    expect(
      container.querySelectorAll(".media-thumbnails__play-badge"),
    ).toHaveLength(2);
  });
});
