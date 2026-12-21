import placeholderJson from "./projects/placeholder.json";
import { parseProjectData } from "./projectData";

export const placeholderProject = parseProjectData(placeholderJson);
