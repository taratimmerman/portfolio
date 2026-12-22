import { useId } from "react";
import type { CallToActionLink } from "../../data/projectData";
import { ProjectLink } from "../ProjectLink/ProjectLink";
import "./ProjectCallToAction.css";

type ProjectCallToActionProps = {
  title: string;
  text: string;
  links: CallToActionLink[];
};

function ProjectCallToAction({
  title,
  text,
  links,
}: ProjectCallToActionProps) {
  const titleId = useId();

  if (links.length === 0) {
    return null;
  }

  return (
    <section
      className="project-call-to-action"
      aria-labelledby={titleId}
    >
      <div className="project-call-to-action__content">
        <h2 id={titleId}>{title}</h2>
        <p>{text}</p>
      </div>
      <ul className="project-call-to-action__list">
        {links.map((link, index) => (
          <li key={`${link.href}-${index}`}>
            <ProjectLink
              href={link.href}
              className={`project-call-to-action__link--${link.variant}`}
            >
              {link.label}
            </ProjectLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ProjectCallToAction;
