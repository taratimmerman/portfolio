import { useMemo } from "react";
import { placeholderProject } from "../../data/placeholderProject";
import type { ProjectData } from "../../data/projectData";
import { resolveProjectAssets } from "../../data/resolveProjectAssets";
import ProjectArchitectureDiagram from "../ProjectArchitectureDiagram/ProjectArchitectureDiagram";
import ProjectCallToAction from "../ProjectCallToAction/ProjectCallToAction";
import ProjectDecisions from "../ProjectDecisions/ProjectDecisions";
import ProjectFigures from "../ProjectFigures/ProjectFigures";
import ProjectRelatedLinks from "../ProjectRelatedLinks/ProjectRelatedLinks";
import ProjectSection from "../ProjectSection/ProjectSection";
import ProjectStats from "../ProjectStats/ProjectStats";
import "./ProjectDetails.css";

type ProjectDetailsProps = {
  project?: ProjectData;
};

function ProjectDetails({ project = placeholderProject }: ProjectDetailsProps) {
  const resolvedProject = useMemo(
    () => resolveProjectAssets(project, import.meta.env.BASE_URL),
    [project],
  );

  if (
    project.stats === undefined &&
    project.architecture === undefined &&
    project.figures === undefined &&
    project.callToAction === undefined
  ) {
    return null;
  }

  return (
    <div className="project-details">
      {project.stats !== undefined && (
        <ProjectStats stats={project.stats} />
      )}
      {project.architecture !== undefined && (
        <ProjectSection
          eyebrow={project.architecture.eyebrow}
          title={project.architecture.title}
          intro={project.architecture.intro}
        >
          <ProjectArchitectureDiagram
            columns={project.architecture.columns}
            caption={project.architecture.caption}
          />
          {project.architecture.decisions !== undefined && (
            <ProjectDecisions decisions={project.architecture.decisions} />
          )}
          {project.architecture.readMore !== undefined && (
            <ProjectRelatedLinks
              label={project.architecture.readMore.label}
              links={project.architecture.readMore.links}
            />
          )}
        </ProjectSection>
      )}
      {project.figures !== undefined && (
        <ProjectSection
          eyebrow={project.figures.eyebrow}
          title={project.figures.title}
        >
          <ProjectFigures items={resolvedProject.figures?.items ?? []} />
        </ProjectSection>
      )}
      {project.callToAction !== undefined && (
        <ProjectCallToAction
          title={project.callToAction.title}
          text={project.callToAction.text}
          links={project.callToAction.links}
        />
      )}
    </div>
  );
}

export default ProjectDetails;
