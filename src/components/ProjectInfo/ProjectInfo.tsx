import "./ProjectInfo.css";
import { formatReleaseDate } from "../../utils/formatReleaseDate";

type ProjectInfoProps = {
  title: string;
  description: string;
  releaseDate: string;
  titleId?: string;
};

function ProjectInfo({
  title,
  description,
  releaseDate,
  titleId,
}: ProjectInfoProps) {
  return (
    <div className="project-info">
      <h2 id={titleId}>{title}</h2>
      <p className="project-info__description">{description}</p>
      <p className="project-info__release-date">
        Release date{" "}
        <time dateTime={releaseDate}>{formatReleaseDate(releaseDate)}</time>
      </p>
    </div>
  );
}

export default ProjectInfo;
