import { useEffect, useRef } from "react";
import type { MediaItem } from "../../data/projectData";
import { getRevealScrollLeft } from "./revealScroll";
import "./MediaThumbnails.css";

type MediaThumbnailsProps = {
  items: MediaItem[];
  activeIndex: number;
  onSelect: (index: number) => void;
};

function MediaThumbnails({
  items,
  activeIndex,
  onSelect,
}: MediaThumbnailsProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const previousActiveIndex = useRef(activeIndex);

  useEffect(() => {
    if (previousActiveIndex.current === activeIndex) {
      return;
    }

    previousActiveIndex.current = activeIndex;

    const list = listRef.current;
    const item = list?.children.item(activeIndex);
    if (!list || !item) {
      return;
    }

    const listRect = list.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    list.scrollLeft = getRevealScrollLeft({
      itemLeft: itemRect.left - listRect.left + list.scrollLeft,
      itemWidth: itemRect.width,
      viewWidth: list.clientWidth,
      current: list.scrollLeft,
    });
  }, [activeIndex]);

  return (
    <ul
      className="media-thumbnails"
      aria-label="Media thumbnails"
      ref={listRef}
    >
      {items.map((item, index) => {
        const isVideo = item.type === "video";
        const thumbnailSrc = isVideo ? item.poster : item.src;

        return (
          <li className="media-thumbnails__item" key={`${item.type}:${item.src}`}>
            <button
              className="media-thumbnails__button"
              type="button"
              aria-label={`Show media ${index + 1}: ${item.alt}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => onSelect(index)}
            >
              {thumbnailSrc ? (
                <img src={thumbnailSrc} alt="" loading="lazy" />
              ) : (
                <span
                  className="media-thumbnails__play-glyph"
                  aria-hidden="true"
                />
              )}
              {isVideo && (
                <span
                  className="media-thumbnails__play-badge"
                  aria-hidden="true"
                />
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default MediaThumbnails;
