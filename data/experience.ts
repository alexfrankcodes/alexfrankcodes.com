import { ExperienceEntry } from "@/lib/types";

/* Mirrors public/AlexanderFrank_Resume.pdf — update both together. */
export const experience: ExperienceEntry[] = [
  {
    id: "southwest-airlines",
    title: "Software Engineer, Crew Scheduling & Recovery",
    organization: "Southwest Airlines",
    period: "June 2021 – Present",
    points: [
      "Build and maintain the mission-critical scheduling applications that 25,000+ crew members (pilots and flight attendants) and hundreds of operational schedulers depend on daily.",
      "Delivered a new secondary pairing API for crew trip pairings, and improved query and data-retrieval performance for trip pairings, crew legality requests, and absence reporting.",
      "Drove team adoption of AI coding tools (Kiro CLI, GitLab Duo) for test generation and code review, teaching context-engineering practices to teammates and cross-functional partners.",
      "Cut a recurring 5-minute manual log-retrieval workflow to under 5 seconds (98% faster) by automating Kubernetes log collection in Bash, shortening incident triage for the whole team.",
      "Diagnosed and resolved production issues across six interconnected crew systems, including codebases outside the team's primary product area.",
      "Led knowledge-transfer sessions on the team's business rule management system, so other engineers can develop and maintain complex scheduling logic and decision rules on their own.",
      "Mentor associate-level engineers through onboarding and technical growth, and take part in Southwest's College Hire and Intern Program (CHIP).",
    ],
  },
  {
    id: "san-jose-state-university",
    title: "B.S., Software Engineering",
    organization: "San Jose State University",
    points: ["Best of Show, SJSU Technology Showcase."],
  },
];
