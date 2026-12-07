import { Download } from "lucide-react";
import { SECTION_IDS } from "@/data/navigation";
import Section from "@/components/Section";
import SocialLinks from "@/components/SocialLinks";

const Contact = () => (
  <Section id={SECTION_IDS.contact} title="Contact">
    <p className="leading-relaxed">
      I{"'"}m always open to new opportunities, collaborations, and mentorship
      requests. Feel free to reach out!
    </p>
    <p className="mt-6">
      <a
        href="mailto:alexfrankcodes@gmail.com"
        className="link-draw break-words text-xl font-semibold tracking-tight text-foreground hover:text-accent sm:text-2xl"
      >
        alexfrankcodes@gmail.com
      </a>
    </p>
    <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
      {/* The pinned column already shows this action as the primary one, so
          here it steps down to the outlined style wherever that column is
          on screen. */}
      <a
        href="/AlexanderFrank_Resume.pdf"
        download
        className="btn btn-primary pinned:btn-secondary"
      >
        <Download aria-hidden="true" className="h-4 w-4" />
        Download resume
      </a>
      <SocialLinks />
    </div>
  </Section>
);

export default Contact;
