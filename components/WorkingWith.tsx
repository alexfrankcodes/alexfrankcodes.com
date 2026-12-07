import { skillGroups } from "@/data/skills";
import { SECTION_IDS } from "@/data/navigation";
import Section from "@/components/Section";

const WorkingWith = () => (
  <Section id={SECTION_IDS.workingWith} title="Working with">
    <dl className="space-y-5">
      {skillGroups.map((group) => (
        <div
          key={group.id}
          className="sm:grid sm:grid-cols-[11rem_1fr] sm:gap-x-6"
        >
          <dt className="font-medium text-foreground">{group.label}</dt>
          <dd className="mt-1 leading-relaxed sm:mt-0">
            {group.skills.join(", ")}
          </dd>
        </div>
      ))}
    </dl>
  </Section>
);

export default WorkingWith;
