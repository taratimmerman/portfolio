import type { LinkData } from "../../data/projectData";
import { ProjectLink } from "../ProjectLink/ProjectLink";
import "./ProjectRelatedLinks.css";

type ProjectRelatedLinksProps = {
  label: string;
  links: LinkData[];
};

function ProjectRelatedLinks({ label, links }: ProjectRelatedLinksProps) {
  if (links.length === 0) {
    return null;
  }

  return (
    <div className="project-related-links">
      <p className="project-related-links__label">{label}</p>
      <ul className="project-related-links__list">
        {links.map((link, index) => (
          <li className="project-related-links__item" key={`${link.href}-${index}`}>
            <ProjectLink href={link.href}>{link.label}</ProjectLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProjectRelatedLinks;
