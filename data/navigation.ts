import { NavItem } from "@/lib/types";

export const SECTION_IDS = {
  about: "about",
  experience: "experience",
  workingWith: "working-with",
  building: "building",
  mentorship: "mentorship",
  contact: "contact",
} as const;

/* Each item's id is the id of the section it points at. */
export const NAV_ITEMS: NavItem[] = [
  { id: SECTION_IDS.about, label: "About" },
  { id: SECTION_IDS.experience, label: "Experience" },
  { id: SECTION_IDS.workingWith, label: "Working with" },
  { id: SECTION_IDS.building, label: "Building" },
  { id: SECTION_IDS.mentorship, label: "Mentorship" },
  { id: SECTION_IDS.contact, label: "Contact" },
];
