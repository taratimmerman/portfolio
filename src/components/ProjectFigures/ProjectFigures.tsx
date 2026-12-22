import type { FigureItem, VideoFigureItem } from "../../data/projectData";
import "./ProjectFigures.css";

type ProjectFiguresProps = {
  items: FigureItem[];
};

function isVideoFigure(item: FigureItem): item is VideoFigureItem {
  return item.type === "video";
}

function ProjectFigures({ items }: ProjectFiguresProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <ul className="project-figures" aria-label="Figures">
      {items.map((item, index) => {
        const isVideo = isVideoFigure(item);

        return (
          <li
            className="project-figures__card"
            key={`${isVideo ? "video" : "image"}-${item.src}-${index}`}
          >
            <figure className="project-figures__figure">
              {isVideo ? (
                <video
                  className="project-figures__media project-figures__video"
                  controls
                  playsInline
                  preload="metadata"
                  poster={item.poster}
                  aria-label={item.alt}
                >
                  <source src={item.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              ) : (
                <img
                  className="project-figures__media project-figures__image"
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                />
              )}
              <figcaption className="project-figures__caption">
                {item.caption}
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}

export default ProjectFigures;
