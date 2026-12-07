import { experience } from "@/data/experience";
import { SECTION_IDS } from "@/data/navigation";
import Section from "@/components/Section";

const Experience = () => (
  <Section id={SECTION_IDS.experience} title="Experience">
    <ul className="space-y-10">
      {experience.map((entry) => (
        <li key={entry.id}>
          <div className="flex flex-col gap-x-6 gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-semibold">{entry.title}</h3>
            {entry.period && (
              <p className="shrink-0 text-sm tabular-nums text-muted">
                {entry.period}
              </p>
            )}
          </div>
          <p className="mt-1">{entry.organization}</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed marker:text-border-strong">
            {entry.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </Section>
);

export default Experience;
