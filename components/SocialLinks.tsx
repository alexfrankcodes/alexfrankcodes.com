import { socialLinks } from "@/data/socialLinks";
import ExternalLink from "@/components/ExternalLink";

/* The profile links (everything except email, which gets its own treatment). */
const SocialLinks = () => (
  <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
    {socialLinks
      .filter((link) => link.href.startsWith("http"))
      .map((link) => (
        <li key={link.id}>
          <ExternalLink href={link.href}>{link.label}</ExternalLink>
        </li>
      ))}
  </ul>
);

export default SocialLinks;
