import { ArrowUpRight } from "lucide-react";

interface ExternalLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

/* A text link that leaves the site. The arrow and the hidden note both say
   so, for sighted and screen-reader visitors alike. */
const ExternalLink = ({ href, children, className }: ExternalLinkProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={className ?? "link"}
  >
    {children}
    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
);

export default ExternalLink;
