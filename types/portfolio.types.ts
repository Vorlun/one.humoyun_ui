export interface Project {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: "AI & Automation" | "Enterprise Systems" | "Speech & Voice AI" | "Web & Security" | "Web & Frontend" | "Backend & APIs" | string;
  liveUrl?: string;
  githubUrl?: string;
  role: string;
  timeline: string;
  metrics: { label: string; value: string; detail: string }[];
  tags: string[];
  description: string;
  architecturalDecisions: string[];
  pipelineSteps?: { title: string; tech: string; desc: string; icon: string }[];
  schemaHighlights?: { table: string; role: string; indexStrategy: string }[];
  codeHighlight?: { language: string; filename: string; snippet: string };
  gradient: string;
  accentColor: string;
}

export interface SkillItem {
  name: string;
  category: "Backend" | "Frontend" | "AI & Systems" | "DevOps & Tools" | "Languages" | string;
  proficiency: number;
  experience: string;
  summary: string;
  terminalSnippet: {
    command: string;
    output: string[];
    metrics: string;
  };
}

export interface TimelineMilestone {
  id: string;
  year: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: "career" | "education" | "award" | "competitive";
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface ProfileData {
  name: string;
  handle: string;
  fullName: string;
  headline: string;
  subheadline: string;
  statusBadge: string;
  location: string;
  email: string;
  phone: string;
  telegram: string;
  telegramUsername: string;
  github: string;
  linkedin: string;
  bio: string;
  cvAtsUrl: string;
  cvFsUrl: string;
  stats: { label: string; value: string }[];
}

export interface PortfolioData {
  profile: ProfileData;
  projects: Project[];
  skills: SkillItem[];
  timeline: TimelineMilestone[];
}
