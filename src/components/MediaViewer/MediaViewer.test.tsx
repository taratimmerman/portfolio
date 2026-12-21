import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { MediaItem } from "../../data/projectData";
import MediaViewer from "./MediaViewer";

describe("MediaViewer", () => {
  it("renders an image with its source and alt text", () => {
    const item: MediaItem = {
      type: "image",
      src: "/images/portrait.png",
      alt: "Portrait image",
    };

    const { container } = render(<MediaViewer item={item} />);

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

    const { container } = render(<MediaViewer item={item} />);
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

    const { container, rerender } = render(<MediaViewer item={videoItem} />);
    const video = container.querySelector("video");

    rerender(<MediaViewer item={imageItem} />);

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

    const { container, rerender } = render(<MediaViewer item={firstItem} />);
    const firstVideo = container.querySelector("video");

    rerender(<MediaViewer item={nextItem} />);

    const nextVideo = container.querySelector("video");
    expect(nextVideo).toHaveAttribute("src", "/videos/second.mp4");
    expect(nextVideo).not.toBe(firstVideo);
    expect(firstVideo?.isConnected).toBe(false);
  });
});
