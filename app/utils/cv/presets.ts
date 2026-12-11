import { experiences, skillTaxonomy } from "./data";
import type { CvPresetId, CvSelection } from "./types";

export interface CvPreset extends CvSelection {
  filename: string;
  /** Keep Deprecated entries (page view only, never a download). */
  includeDeprecated?: boolean;
}

/**
 * Hand-written CV Selections. `all` is the full history shown on the page;
 * `front` / `full` sit behind the two classic download buttons. Resolved via
 * `resolveCv()`, the same path AI-tailored output takes.
 */
export const cvPresets: Record<CvPresetId, CvPreset> = {
  all: {
    filename: "Rafael_Maciel_CV.pdf",
    includeDeprecated: true,
    position: "Senior Software Engineer",
    summary:
      "Senior Software Engineer with 8+ years of experience in web development, specializing in modern TypeScript technologies such as React, Next.js, Vue.js, Nuxt and Node.js. Skilled in developing AI-powered features end to end, from agent design to evaluation and reliability. Experienced in collaborating remotely with global teams to deliver scalable, user-focused web solutions.",
    experienceIds: experiences.map((e) => e.id),
    // Only D2Brain is showcased on the page.
    projectIds: ["d2brain"],
    skills: skillTaxonomy,
  },
  front: {
    filename: "Rafael_Maciel_Frontend_CV.pdf",
    position: "Senior Frontend Engineer",
    summary:
      "Senior Software Engineer with 8+ years of experience in frontend development, specializing in modern TypeScript technologies such as React, Next.js, Vue.js and Nuxt. Skilled in developing AI-powered features end to end, from agent design to evaluation and reliability. Experienced in collaborating remotely with global teams to deliver scalable, user-focused web solutions.",
    experienceIds: [
      "trio-flyreel-2025",
      "trio-studylog-2025",
      "trio-path-mobile-2024",
      "trio-tally-2023",
      "trio-path-web-2022",
    ],
    projectIds: ["d2brain"],
    skills: {
      Languages: ["TypeScript", "JavaScript", "HTML", "CSS"],
      AI: ["Google ADK", "AI SDK", "LLM Evals"],
      "Frameworks & Libraries": [
        "React",
        "Vue.js",
        "Next.js",
        "Nuxt.js",
        "React Native",
        "Electron",
        "Pinia",
        "Tailwind CSS",
        "Chakra UI",
        "Storybook",
        "GraphQL",
        "Apollo GraphQL",
        "Vite",
        "Node.js",
      ],
      Testing: ["Jest", "Vitest", "Playwright", "Maestro"],
      Tools: [
        "Claude Code",
        "Codex",
        "T3 Code",
        "GitHub Copilot",
        "Git",
        "CI/CD",
      ],
    },
  },
  full: {
    filename: "Rafael_Maciel_Fullstack_CV.pdf",
    position: "Senior Software Engineer",
    summary:
      "Senior Software Engineer with 8+ years of experience in web development, specializing in modern TypeScript technologies such as React, Next.js, Vue.js, Nuxt and Node.js. Skilled in developing AI-powered features end to end, from agent design to evaluation and reliability. Experienced in collaborating remotely with global teams to deliver scalable, user-focused web solutions.",
    experienceIds: [
      "trio-flyreel-2025",
      "trio-stamptv-2025",
      "trio-studylog-2025",
      "trio-path-mobile-2024",
      "trio-optel-2021",
    ],
    projectIds: ["d2brain"],
    skills: {
      Languages: ["TypeScript", "JavaScript", "HTML", "CSS", "SQL"],
      AI: ["Google ADK", "AI SDK", "LLM Evals"],
      "Frameworks & Libraries": [
        "React",
        "Vue.js",
        "Next.js",
        "Nuxt.js",
        "React Native",
        "Node.js",
        "Express",
        "NestJS",
        "FastAPI",
        "GraphQL",
        "Apollo GraphQL",
        "Tailwind CSS",
        "Vite",
      ],
      Testing: ["Jest", "Vitest", "Playwright"],
      Tools: [
        "Claude Code",
        "Codex",
        "T3 Code",
        "GitHub Copilot",
        "Git",
        "Docker",
        "CI/CD",
      ],
      "Data & Cloud": [
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Prisma",
        "GCP",
        "AWS",
        "Kubernetes",
      ],
    },
  },
};
