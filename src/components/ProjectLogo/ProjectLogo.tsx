import "./ProjectLogo.css";

type ProjectLogoProps = {
  src: string;
  alt: string;
};

function ProjectLogo({ src, alt }: ProjectLogoProps) {
  return (
    <div className="project-logo">
      <img src={src} alt={alt} decoding="async" />
    </div>
  );
}

export default ProjectLogo;
