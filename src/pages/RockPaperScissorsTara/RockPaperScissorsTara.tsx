import ProjectDetails from "../../components/ProjectDetails/ProjectDetails";
import ProjectShowcase from "../../components/ProjectShowcase/ProjectShowcase";
import type { ProjectData } from "../../data/projectData";
import rpstProject from "../../data/projects/rock-paper-scissors-tara.json";
import "./RockPaperScissorsTara.css";

const project = rpstProject as ProjectData;

function RockPaperScissorsTara() {
  return (
    <main className="rock-paper-scissors-tara">
      <ProjectShowcase project={project} />
      <ProjectDetails project={project} />
    </main>
  );
}

export default RockPaperScissorsTara;
