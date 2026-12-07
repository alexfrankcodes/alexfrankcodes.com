interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

/* On small screens the heading pins to the top while its section scrolls,
   standing in for the section nav that only exists in the wide layout. */
const Section = ({ id, title, children }: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-heading`}
    className="pt-12 first:pt-0 lg:scroll-mt-[var(--column-pad)] lg:pt-24"
  >
    <h2
      id={`${id}-heading`}
      className="sticky top-0 z-10 mb-6 border-b border-border bg-background py-3 text-xl font-semibold tracking-tight lg:static lg:mb-8 lg:border-0 lg:p-0"
    >
      {title}
    </h2>
    {children}
  </section>
);

export default Section;
