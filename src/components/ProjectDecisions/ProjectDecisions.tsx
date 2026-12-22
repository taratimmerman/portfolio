import type { DecisionItem } from "../../data/projectData";
import { ProjectLink } from "../ProjectLink/ProjectLink";
import "./ProjectDecisions.css";

type ProjectDecisionsProps = {
  decisions: DecisionItem[];
};

function ProjectDecisions({ decisions }: ProjectDecisionsProps) {
  if (decisions.length === 0) {
    return null;
  }

  return (
    <ul className="project-decisions" aria-label="Design decisions">
      {decisions.map((decision, index) => (
        <li
          className="project-decisions__card"
          key={`${decision.title}-${index}`}
        >
          <h3>{decision.title}</h3>
          <p>{decision.description}</p>
          {decision.link !== undefined && (
            <ProjectLink
              className="project-decisions__link"
              href={decision.link.href}
            >
              {decision.link.label}
            </ProjectLink>
          )}
        </li>
      ))}
    </ul>
  );
}

export default ProjectDecisions;
