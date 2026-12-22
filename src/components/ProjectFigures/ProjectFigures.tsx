import type { FigureItem } from "../../data/projectData";
import "./ProjectFigures.css";

type ProjectFiguresProps = {
  items: FigureItem[];
};

function ProjectFigures({ items }: ProjectFiguresProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <ul className="project-figures" aria-label="Figures">
      {items.map((item, index) => (
        <li className="project-figures__card" key={`${item.src}-${index}`}>
          <figure className="project-figures__figure">
            <img
              className="project-figures__image"
              src={item.src}
              alt={item.alt}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="project-figures__caption">
              {item.caption}
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export default ProjectFigures;
