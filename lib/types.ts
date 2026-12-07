export interface NavItem {
  /* the id of the homepage section this item scrolls to */
  id: string;
  label: string;
}

export interface ExperienceEntry {
  id: string;
  title: string;
  organization: string;
  /* absent = undated, e.g. a degree */
  period?: string;
  points: string[];
}

export interface SkillGroup {
  id: string;
  label: string;
  skills: string[];
}

export interface BuildingProject {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  /* public/ path to the project's app icon; absent = title stands alone */
  icon?: string;
  /* an absent link is simply not rendered */
  github?: string;
  devLog?: string;
  demo?: string;
}

export interface DevlogProject {
  slug: string;
  title: string;
  description: string;
  draft?: boolean;
}

export interface DevlogPostMeta {
  slug: string;
  projectSlug: string;
  title: string;
  date: string;
  summary: string;
  draft?: boolean;
}

export interface DevlogPost extends DevlogPostMeta {
  content: string;
}

export interface MentorshipArea {
  id: string;
  title: string;
  description: string;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
}
