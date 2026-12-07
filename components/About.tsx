import { SECTION_IDS } from "@/data/navigation";
import Section from "@/components/Section";

const About = () => (
  <Section id={SECTION_IDS.about} title="About">
    <div className="space-y-4 leading-relaxed">
      <p>
        Hi there! I{"'"}m a full-stack engineer working remotely from San
        Jose, CA. I care about building software that{"'"}s fast, reliable,
        accessible, and pleasant to use.
      </p>
      <p>
        When I{"'"}m not writing code, you can find me hiking, reading,
        traveling, learning, playing video games, or spending time with friends
        and family.
      </p>
    </div>
  </Section>
);

export default About;
