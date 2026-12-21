import "./ProjectTags.css";

type ProjectTagsProps = {
  tags: string[];
};

function ProjectTags({ tags }: ProjectTagsProps) {
  if (tags.length === 0) {
    return null;
  }

  return (
    <div className="project-tags">
      <ul className="project-tags__list" aria-label="Project tags">
        {tags.map((tag) => (
          <li className="project-tags__tag" key={tag}>
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProjectTags;
