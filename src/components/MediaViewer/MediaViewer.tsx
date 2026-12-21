import type { KeyboardEvent } from "react";
import type { MediaItem } from "../../data/projectData";
import "./MediaViewer.css";

type MediaViewerProps = {
  item: MediaItem;
  index: number;
  count: number;
  onPrevious: () => void;
  onNext: () => void;
};

function MediaViewer({
  item,
  index,
  count,
  onPrevious,
  onNext,
}: MediaViewerProps) {
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const target = event.target;
    if (
      target !== event.currentTarget &&
      !(target instanceof HTMLButtonElement &&
        target.classList.contains("media-viewer__arrow"))
    ) {
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      onPrevious();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      onNext();
    }
  }

  return (
    <div
      className="media-viewer"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {item.type === "image" ? (
        <img key={item.src} src={item.src} alt={item.alt} />
      ) : (
        <video
          key={item.src}
          src={item.src}
          poster={item.poster}
          controls
          preload="metadata"
          playsInline
          aria-label={item.alt}
        />
      )}
      <button
        className="media-viewer__arrow media-viewer__arrow--previous"
        type="button"
        aria-label="Previous media"
        hidden={count <= 1}
        onClick={onPrevious}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        className="media-viewer__arrow media-viewer__arrow--next"
        type="button"
        aria-label="Next media"
        hidden={count <= 1}
        onClick={onNext}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
      <span className="media-viewer__counter" aria-hidden="true">
        {index + 1} / {count}
      </span>
      <span className="media-viewer__sr-only" aria-live="polite">
        Media {index + 1} of {count}
      </span>
    </div>
  );
}

export default MediaViewer;
