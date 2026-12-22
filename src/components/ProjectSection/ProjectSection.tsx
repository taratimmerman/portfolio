import { useId, type ReactNode } from "react";
import "./ProjectSection.css";

type ProjectSectionProps = {
  title: string;
  eyebrow?: string;
  intro?: string;
  children?: ReactNode;
};

function ProjectSection({
  title,
  eyebrow,
  intro,
  children,
}: ProjectSectionProps) {
  const titleId = useId();

  return (
    <section className="project-section" aria-labelledby={titleId}>
      <div className="project-section__heading">
        {eyebrow !== undefined && (
          <p className="project-section__eyebrow">{eyebrow}</p>
        )}
        <h2 id={titleId}>{title}</h2>
        {intro !== undefined && (
          <p className="project-section__intro">{intro}</p>
        )}
      </div>
      {children}
    </section>
  );
}

export default ProjectSection;
