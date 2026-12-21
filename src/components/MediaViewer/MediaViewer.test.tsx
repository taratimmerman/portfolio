import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { MediaItem } from "../../data/projectData";
import MediaViewer from "./MediaViewer";

function renderViewer(
  item: MediaItem,
  {
    index = 0,
    count = 1,
    onPrevious = vi.fn(),
    onNext = vi.fn(),
  }: {
    index?: number;
    count?: number;
    onPrevious?: () => void;
    onNext?: () => void;
  } = {},
) {
  return render(
    <MediaViewer
      item={item}
      index={index}
      count={count}
      onPrevious={onPrevious}
      onNext={onNext}
    />,
  );
}

describe("MediaViewer", () => {
  it("renders an image with its source and alt text", () => {
    const item: MediaItem = {
      type: "image",
      src: "/images/portrait.png",
      alt: "Portrait image",
    };

    const { container } = renderViewer(item);

    expect(screen.getByRole("img", { name: "Portrait image" })).toHaveAttribute(
      "src",
      "/images/portrait.png",
    );
    expect(container.querySelector("video")).toBeNull();
  });

  it("renders a video with controls, poster and an accessible label", () => {
    const item: MediaItem = {
      type: "video",
      src: "/videos/demo.mp4",
      poster: "/images/demo-poster.png",
      alt: "Demo video",
    };

    const { container } = renderViewer(item);
    const video = container.querySelector("video");

    expect(video).not.toBeNull();
    expect(video).toHaveAttribute("src", "/videos/demo.mp4");
    expect(video).toHaveAttribute("poster", "/images/demo-poster.png");
    expect(video).toHaveAttribute("controls");
    expect(video).toHaveAttribute("preload", "metadata");
    expect(video).toHaveAttribute("playsinline");
    expect(video).toHaveAttribute("aria-label", "Demo video");
    expect(video).not.toHaveAttribute("autoplay");
    expect(video).not.toHaveAttribute("loop");
    expect(container.querySelector("img")).toBeNull();
  });

  it("swaps the rendered media element when the item changes", () => {
    const videoItem: MediaItem = {
      type: "video",
      src: "/videos/demo.mp4",
      alt: "Demo video",
    };
    const imageItem: MediaItem = {
      type: "image",
      src: "/images/demo.png",
      alt: "Demo image",
    };

    const { container, rerender } = renderViewer(videoItem);
    const video = container.querySelector("video");

    rerender(
      <MediaViewer
        item={imageItem}
        index={0}
        count={1}
        onPrevious={vi.fn()}
        onNext={vi.fn()}
      />,
    );

    expect(container.querySelector("img")).toHaveAttribute(
      "src",
      "/images/demo.png",
    );
    expect(container.querySelector("video")).toBeNull();
    expect(video?.isConnected).toBe(false);
  });

  it("remounts the video when its source changes", () => {
    const firstItem: MediaItem = {
      type: "video",
      src: "/videos/first.mp4",
      alt: "First video",
    };
    const nextItem: MediaItem = {
      type: "video",
      src: "/videos/second.mp4",
      alt: "Second video",
    };

    const { container, rerender } = renderViewer(firstItem);
    const firstVideo = container.querySelector("video");

    rerender(
      <MediaViewer
        item={nextItem}
        index={0}
        count={1}
        onPrevious={vi.fn()}
        onNext={vi.fn()}
      />,
    );

    const nextVideo = container.querySelector("video");
    expect(nextVideo).toHaveAttribute("src", "/videos/second.mp4");
    expect(nextVideo).not.toBe(firstVideo);
    expect(firstVideo?.isConnected).toBe(false);
  });

  it("renders accessible previous and next buttons that call their handlers", () => {
    const item: MediaItem = {
      type: "image",
      src: "/images/portrait.png",
      alt: "Portrait image",
    };
    const onPrevious = vi.fn();
    const onNext = vi.fn();

    renderViewer(item, { count: 3, onPrevious, onNext });

    fireEvent.click(screen.getByRole("button", { name: "Previous media" }));
    fireEvent.click(screen.getByRole("button", { name: "Next media" }));

    expect(onPrevious).toHaveBeenCalledOnce();
    expect(onNext).toHaveBeenCalledOnce();
  });

  it("hides navigation buttons when there is only one item", () => {
    const item: MediaItem = {
      type: "image",
      src: "/images/portrait.png",
      alt: "Portrait image",
    };

    renderViewer(item);

    expect(
      screen.queryByRole("button", { name: "Previous media" }),
    ).toBeNull();
    expect(screen.queryByRole("button", { name: "Next media" })).toBeNull();
  });

  it.each([
    { index: 0, count: 7, counter: "1 / 7", announcement: "Media 1 of 7" },
    { index: 6, count: 7, counter: "7 / 7", announcement: "Media 7 of 7" },
  ])(
    "shows the position counter at index $index",
    ({ index, count, counter, announcement }) => {
      const item: MediaItem = {
        type: "image",
        src: "/images/portrait.png",
        alt: "Portrait image",
      };

      renderViewer(item, { index, count });

      expect(screen.getByText(counter)).toHaveAttribute("aria-hidden", "true");
      expect(screen.getByText(announcement)).toHaveAttribute(
        "aria-live",
        "polite",
      );
    },
  );

  it("navigates with arrow keys when the wrapper is focused", () => {
    const item: MediaItem = {
      type: "image",
      src: "/images/portrait.png",
      alt: "Portrait image",
    };
    const onPrevious = vi.fn();
    const onNext = vi.fn();
    const { container } = renderViewer(item, { count: 3, onPrevious, onNext });
    const wrapper = container.querySelector<HTMLDivElement>(".media-viewer");

    expect(wrapper).toHaveAttribute("tabindex", "0");
    wrapper?.focus();
    expect(wrapper).toHaveFocus();
    fireEvent.keyDown(wrapper!, { key: "ArrowRight" });
    fireEvent.keyDown(wrapper!, { key: "ArrowLeft" });

    expect(onNext).toHaveBeenCalledOnce();
    expect(onPrevious).toHaveBeenCalledOnce();
  });

  it("does not navigate when arrow keys are pressed on a video", () => {
    const item: MediaItem = {
      type: "video",
      src: "/videos/demo.mp4",
      alt: "Demo video",
    };
    const onPrevious = vi.fn();
    const onNext = vi.fn();
    const { container } = renderViewer(item, { count: 3, onPrevious, onNext });

    fireEvent.keyDown(container.querySelector("video")!, { key: "ArrowRight" });
    fireEvent.keyDown(container.querySelector("video")!, { key: "ArrowLeft" });

    expect(onPrevious).not.toHaveBeenCalled();
    expect(onNext).not.toHaveBeenCalled();
  });
});
