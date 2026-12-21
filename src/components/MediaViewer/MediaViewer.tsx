import type { MediaItem } from "../../data/projectData";
import "./MediaViewer.css";

type MediaViewerProps = {
  item: MediaItem;
};

function MediaViewer({ item }: MediaViewerProps) {
  return (
    <div className="media-viewer">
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
    </div>
  );
}

export default MediaViewer;
