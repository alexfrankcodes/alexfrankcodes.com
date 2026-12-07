import { Download, Mail } from "lucide-react";
import SectionNav from "@/components/SectionNav";
import SocialLinks from "@/components/SocialLinks";
import { ThemeToggle } from "@/components/ThemeToggle";

/* Who Alex is and the two things a recruiter came to do. In the wide layout
   this column stays pinned beside the scrolling sections. */
const Sidebar = () => (
  <header className="flex flex-col pb-12 pt-10 lg:self-start lg:py-[var(--column-pad)] pinned:sticky pinned:top-0 pinned:h-svh pinned:justify-between">
    <div>
      <h1 data-contour-peak className="text-4xl font-semibold tracking-tight sm:text-5xl">
        Alex Frank
      </h1>
      <p className="mt-3 text-lg font-medium text-foreground">
        Software engineer at Southwest Airlines
      </p>
      <p className="mt-3 max-w-sm leading-relaxed">
        I build and maintain the crew scheduling applications that more than
        25,000 pilots and flight attendants depend on every day.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href="/AlexanderFrank_Resume.pdf"
          download
          className="btn btn-primary"
        >
          <Download aria-hidden="true" className="h-4 w-4" />
          Download resume
        </a>
        <a href="mailto:alexfrankcodes@gmail.com" className="btn btn-secondary">
          <Mail aria-hidden="true" className="h-4 w-4" />
          Email me
        </a>
      </div>
      <SectionNav className="mt-10 hidden lg:block" />
    </div>
    <div className="mt-8 flex items-center justify-between gap-4 lg:mt-10">
      <SocialLinks />
      <ThemeToggle />
    </div>
  </header>
);

export default Sidebar;
