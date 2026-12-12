import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type Stat = {
  label: string;
  value: number;
  suffix?: string;
};

export type Project = {
  title: string;
  slug: string;
  description: string;
  image: string;
  imageFit?: "cover" | "contain";
  images: string[];
  technologies: string[];
  github?: string;
  privateCode?: boolean;
  demo: string;
};

export type GitHubRepository = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
  updated_at: string;
};
export type TimelineItem = {
  title: string;
  company: string;
  date: string;
  description: string;
  technologies: string[];
};

export type Skill = {
  name: string;
  icon: LucideIcon;
  evidence?: string;
  evidenceUrl?: string;
};

export type SkillCategory = {
  title: string;
  skills: Skill[];
};

export type Certificate = {
  title: string;
  institution: string;
  hours: string;
  year: string;
  image: string;
  url: string;
};
