import { useId, useMemo } from "react";
import { placeholderProject } from "../../data/placeholderProject";
import type { ProjectData } from "../../data/projectData";
import { resolveProjectAssets } from "../../data/resolveProjectAssets";
import MediaGallery from "../MediaGallery/MediaGallery";
import ProjectInfo from "../ProjectInfo/ProjectInfo";
import ProjectLogo from "../ProjectLogo/ProjectLogo";
import ProjectTags from "../ProjectTags/ProjectTags";
import "./ProjectShowcase.css";

type ProjectShowcaseProps = {
  project?: ProjectData;
};

function ProjectShowcase({ project = placeholderProject }: ProjectShowcaseProps) {
  const titleId = useId();
  const resolvedProject = useMemo(
    () => resolveProjectAssets(project, import.meta.env.BASE_URL),
    [project],
  );

  return (
    <section className="project-showcase" aria-labelledby={titleId}>
      <MediaGallery key={project.id} items={resolvedProject.media} />
      <div className="project-showcase__details">
        {resolvedProject.logo && (
          <ProjectLogo
            src={resolvedProject.logo.src}
            alt={resolvedProject.logo.alt}
          />
        )}
        <ProjectInfo
          title={project.title}
          description={project.description}
          releaseDate={project.releaseDate}
          titleId={titleId}
        />
        <ProjectTags tags={project.tags} />
      </div>
    </section>
  );
}

export default ProjectShowcase;
