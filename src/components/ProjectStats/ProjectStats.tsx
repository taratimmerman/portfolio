import type { StatItem } from "../../data/projectData";
import "./ProjectStats.css";

type ProjectStatsProps = {
  stats: StatItem[];
};

function ProjectStats({ stats }: ProjectStatsProps) {
  if (stats.length === 0) {
    return null;
  }

  return (
    <section className="project-stats" aria-label="Project at a glance">
      <dl className="project-stats__list">
        {stats.map((stat, index) => (
          <div className="project-stats__item" key={`${stat.label}-${index}`}>
            <dt className="project-stats__label">{stat.label}</dt>
            <dd className="project-stats__value">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default ProjectStats;
