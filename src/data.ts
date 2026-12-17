export interface PortfolioEnv {
  github: string;
  linkedIn: string;
  email: string;
  location: string;
}

export const NAV_ITEMS = ['Work', 'Experience', 'Contact'];

export const HERO_PHOTO_CREDIT = 'Brett Sayles / Pexels';

export const SKILLS = [
  {
    category: "Languages",
    items: ["JavaScript", "TypeScript","Python"]
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "jQuery"]
  },
  {
    category: "Backend",
    items: ["Node.js", "Express","FastApi"]
  },
  {
    category: "Tools",
    items: ["AWS", "Docker", "Git", "Jenkins"]
  },
];

interface Project {
  title: string;
  problem: string;
  built: string;
  stack: string[];
  github?: string;
  live?: string;
}

// TODO: Add other projects once their details and URLs are verified.
export const PROJECTS: Project[] = [
  {
    title: 'Trello-dev',
    problem: 'Organising work across boards and organisations while keeping related files and images accessible.',
    built: 'A Trello-style app with boards, organisations, and file/image uploads.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/Thundergod2000/Trello-dev',
    live: 'https://trello-dev-teal.vercel.app/',
  },
];

export const EXPERIENCE = [
  {
    company: 'TCS',
    period: 'Jan 2022 to present',
    highlights: [
      'Lead application developer on an automotive client project: AWS server management, Next.js/Node.js work on legacy apps, and POCs.',
      'Built an application health check app tracking 20 batches on AWS and on-prem with daily email reports; it flagged a batch failure, leading to about 10% cost saving.',
      'Built an AI chatbot that answers team queries about internal documents using RAG on Databricks.',
      'Built a log analysis dashboard from 0 to production, storing batch logs similar to Splunk.',
    ],
  },
];
