import { SkillGroup } from "@/lib/types";

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    skills: ["TypeScript", "JavaScript", "Java", "Python", "Rust", "SQL", "Bash"],
  },
  {
    id: "frontend",
    label: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "Sass", "HTML", "CSS"],
  },
  {
    id: "backend-cloud",
    label: "Backend and cloud",
    skills: [
      "Node.js",
      "GraphQL",
      "REST APIs",
      "Postgres",
      "AWS",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "Linux",
      "Git",
    ],
  },
  {
    id: "ai-agents",
    label: "AI and agents",
    skills: [
      "Claude Agent SDK",
      "LLM API integration",
      "Multi-agent orchestration",
    ],
  },
];
