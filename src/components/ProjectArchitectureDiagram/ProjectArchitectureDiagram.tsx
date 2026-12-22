import type { DiagramNode } from "../../data/projectData";
import "./ProjectArchitectureDiagram.css";

export type ProjectArchitectureDiagramProps = {
  columns: DiagramNode[][];
  caption?: string;
};

function ProjectArchitectureDiagram({
  columns,
  caption,
}: ProjectArchitectureDiagramProps) {
  if (columns.length === 0) {
    return null;
  }

  return (
    <figure className="project-architecture-diagram">
      <div className="project-architecture-diagram__grid">
        {columns.map((column, columnIndex) => (
          <ul
            className="project-architecture-diagram__column"
            key={`column-${columnIndex}`}
          >
            {column.map((node, nodeIndex) => {
              const variant = node.variant ?? "default";

              return (
                <li
                  className={`project-architecture-diagram__node project-architecture-diagram__node--${variant}`}
                  key={`${node.label}-${nodeIndex}`}
                >
                  <span className="project-architecture-diagram__label">
                    {node.label}
                  </span>
                  {node.description !== undefined && (
                    <span className="project-architecture-diagram__description">
                      {node.description}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        ))}
      </div>
      {caption !== undefined && (
        <figcaption className="project-architecture-diagram__caption">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export default ProjectArchitectureDiagram;
