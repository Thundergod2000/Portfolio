export interface PortfolioEnv {
  github: string;
  linkedIn: string;
  email: string;
  location: string;
}

export const NAV_ITEMS = ['About', 'Skills', 'Experience', 'Projects', 'Contact'];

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
  },
];

export const EXPERIENCE = [
  
  {
    company: 'TCS',
    period: 'Jan 2022 to present',
    highlights: [
      'Built an onboarding portal used by business users to onboard VIN data.',
      'Built an application health check app tracking 20 batches on AWS and on-prem with daily email reports; it flagged a batch failure, leading to about 10% cost saving.',
      'Lead application developer on an automotive client project: AWS server management, Next.js/Node.js work on legacy apps, POCs.',
      'Supporting batches which run millions of records each day and managing incidents in between teams',
      'Build an AI chatbot which answers teams query about internal documents based on RAG on Databricks',
      'From 0 to Prod a Log Analysis dashboard which stores batch\'s logs similar to Splunk',
      'AI Agents which reviews committed code and saves tokens using RTK',
      'AI Agents from Scratch for ESQL Broker Application which debugs and explains codebase'
    ],
  }  
];
