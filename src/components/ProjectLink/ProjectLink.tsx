import type { ReactNode } from "react";
import "./ProjectLink.css";

type ProjectLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
};

export function ProjectLink({
  href,
  className,
  children,
}: ProjectLinkProps) {
  return (
    <a
      className={`project-link${className ? ` ${className}` : ""}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      {" "}
      <span className="project-link__sr-only">(opens in a new tab)</span>
    </a>
  );
}
