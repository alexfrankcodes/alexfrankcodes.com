import { buildingProjects } from "@/data/building";
import { SECTION_IDS } from "@/data/navigation";
import Section from "@/components/Section";
import ProjectItem from "@/components/ProjectItem";

const Building = () => (
  <Section id={SECTION_IDS.building} title="Building">
    <ul className="space-y-10">
      {buildingProjects.map((project) => (
        <ProjectItem key={project.id} project={project} />
      ))}
    </ul>
  </Section>
);

export default Building;
