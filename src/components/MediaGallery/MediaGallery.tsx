import { useState } from "react";
import type { MediaItem } from "../../data/projectData";
import MediaThumbnails from "../MediaThumbnails/MediaThumbnails";
import MediaViewer from "../MediaViewer/MediaViewer";
import { stepIndex } from "./mediaNavigation";
import "./MediaGallery.css";

type MediaGalleryProps = {
  items: MediaItem[];
};

function MediaGallery({ items }: MediaGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const index = Math.min(activeIndex, items.length - 1);

  if (items.length === 0) {
    return (
      <div className="media-gallery">
        <div className="media-gallery__empty">No media available</div>
      </div>
    );
  }

  return (
    <div className="media-gallery">
      <MediaViewer
        item={items[index]}
        index={index}
        count={items.length}
        onPrevious={() => setActiveIndex(stepIndex(index, items.length, -1))}
        onNext={() => setActiveIndex(stepIndex(index, items.length, 1))}
      />
      {items.length > 1 && (
        <MediaThumbnails
          items={items}
          activeIndex={index}
          onSelect={setActiveIndex}
        />
      )}
    </div>
  );
}

export default MediaGallery;
