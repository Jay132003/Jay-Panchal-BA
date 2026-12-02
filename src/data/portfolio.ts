export const profile = {
  name: 'Jay Panchal',
  initials: 'JP',
  role: 'Business Analyst · Solutions Engineer',
  email: 'panchalj481@gmail.com',
  phone: '+919624287628',
  instagram: 'https://www.instagram.com/offx.jayyy/',
  bio: 'A Business Analyst & Solutions Engineer crafting AI-driven workflows that turn complex operations into calm, scalable systems for the people who use them.',
  status: 'Where business meets effortless automation.',
  resumePath: '/assets/jay-panchal-resume.pdf',
} as const;

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  isCurrent?: boolean;
  /** One line for the landing page; the Work page shows every detail. */
  headline: string;
  details: string[];
  website?: string;
  linkedIn?: string;
  technologies?: { name: string; icon: string }[];
  /** What Jay does there day to day — four short lines for the landing's
   *  Experience box (current role only). Drafted from `details`, Nov 1. */
  doing?: string[];
};

export const experiences: ExperienceItem[] = [
  {
    company: 'Neome.ai',
    role: 'Business Analyst',
    period: 'Jun 2024 – Present',
    location: 'Ahmedabad, India',
    isCurrent: true,
    headline: 'Shipped 100+ automation modules and automated 70% of manual work.',
    doing: [
      'Run requirement discovery — BRDs, FRDs and user stories',
      'Design workflow rules, escalations and event-driven triggers',
      'Own UAT cycles and go-live with engineering and QA',
      'Build automated dashboards and reporting workflows',
    ],
    website: 'https://neome.ai',
    linkedIn: 'https://www.linkedin.com/company/neome-ai/',
    technologies: [
      { name: 'OpenAI',      icon: 'https://cdn.jsdelivr.net/npm/simple-icons/icons/openai.svg' },
      { name: 'Claude',      icon: 'https://cdn.simpleicons.org/claude' },
      { name: 'Figma',       icon: `${DEVICON}/figma/figma-original.svg` },
      { name: 'Jira',        icon: `${DEVICON}/jira/jira-original.svg` },
      { name: 'React',       icon: `${DEVICON}/react/react-original.svg` },
      { name: 'Next.js',     icon: `${DEVICON}/nextjs/nextjs-original.svg` },
      { name: 'Salesforce',  icon: `${DEVICON}/salesforce/salesforce-original.svg` },
      { name: 'Notion',      icon: 'https://cdn.simpleicons.org/notion' },
      { name: 'SQL',         icon: `${DEVICON}/mysql/mysql-original.svg` },
      { name: 'Excel',       icon: '/assets/icons/excel.svg' },
      { name: 'Postman',     icon: `${DEVICON}/postman/postman-original.svg` },
      { name: 'Git',         icon: `${DEVICON}/git/git-original.svg` },
    ],
    details: [
      'Delivered 100+ enterprise automation modules — Leads, Visits, Quotations, Approvals, Dashboards, Data Management — used by 100+ users across multiple industries.',
      'Automated 70% of manual operations by designing validations, workflow rules, escalations, reminders and event-driven triggers, reducing turnaround times significantly.',
      'Led requirement discovery and documentation — BRDs, FRDs, user stories and workflow diagrams — aligning business needs with engineering and QA teams.',
      'Accelerated implementation speed by 50% through reusable components, standardized logic templates and modular workflow patterns.',
      'Owned UAT cycles and go-live execution, resolving blockers and streamlining release planning across cross-functional teams.',
      'Enabled data-driven decision-making by designing automated dashboards and structured reporting workflows.',
    ],
  },
  {
    company: 'Brainybeam Info-Tech Pvt Ltd',
    role: 'Frontend Development Intern',
    period: 'Jan 2024 – Jul 2024',
    location: 'Ahmedabad, India',
    headline: 'Built Android apps with REST APIs and client-server workflows.',
    technologies: [
      { name: 'Android', icon: `${DEVICON}/android/android-original.svg` },
      { name: 'MySQL',   icon: `${DEVICON}/mysql/mysql-original.svg` },
      { name: 'HTML5',   icon: `${DEVICON}/html5/html5-original.svg` },
      { name: 'Git',     icon: `${DEVICON}/git/git-original.svg` },
    ],
    details: [
      'Built foundational skills in Android development, REST API integration, MySQLite and client-server workflow design.',
      'Strengthened technical depth to support engineering collaboration in automation and process optimization projects.',
    ],
  },
  {
    company: 'QSpiders',
    role: 'Development & Testing Trainee',
    period: 'Jul 2023 – Aug 2023',
    location: 'Ahmedabad, India',
    headline: 'Trained in Python, SQL, web development and manual testing.',
    technologies: [
      { name: 'Python', icon: `${DEVICON}/python/python-original.svg` },
      { name: 'SQL',    icon: `${DEVICON}/mysql/mysql-original.svg` },
      { name: 'HTML5',  icon: `${DEVICON}/html5/html5-original.svg` },
    ],
    details: [
      'Trained in Python, SQL, Web Development and Manual Testing through an intensive software engineering program.',
      'Developed mini-projects involving data handling, API usage and backend logic implementation.',
      'Gained practical SDLC exposure and improved debugging, documentation and analytical skills.',
    ],
  },
];

export type StackGroup = {
  title: string;
  items: { name: string; icon: string }[];
};

export const stackGroups: StackGroup[] = [
  {
    title: 'Analysis & Delivery',
    items: [
      { name: 'Jira',       icon: `${DEVICON}/jira/jira-original.svg` },
      { name: 'Confluence', icon: `${DEVICON}/confluence/confluence-original.svg` },
      { name: 'Notion',     icon: 'https://cdn.simpleicons.org/notion' },
      { name: 'Excel',      icon: '/assets/icons/excel.svg' },
    ],
  },
  {
    title: 'Design',
    items: [
      { name: 'Figma', icon: `${DEVICON}/figma/figma-original.svg` },
    ],
  },
  {
    title: 'Data & APIs',
    items: [
      { name: 'SQL',        icon: `${DEVICON}/mysql/mysql-original.svg` },
      { name: 'Postman',    icon: `${DEVICON}/postman/postman-original.svg` },
      { name: 'Python',     icon: `${DEVICON}/python/python-original.svg` },
      { name: 'Salesforce', icon: `${DEVICON}/salesforce/salesforce-original.svg` },
    ],
  },
  {
    title: 'AI',
    items: [
      { name: 'OpenAI', icon: 'https://cdn.jsdelivr.net/npm/simple-icons/icons/openai.svg' },
      { name: 'Claude', icon: 'https://cdn.simpleicons.org/claude' },
    ],
  },
  {
    title: 'Engineering',
    items: [
      { name: 'Git',     icon: `${DEVICON}/git/git-original.svg` },
      { name: 'React',   icon: `${DEVICON}/react/react-original.svg` },
      { name: 'Next.js', icon: `${DEVICON}/nextjs/nextjs-original.svg` },
      { name: 'Android', icon: `${DEVICON}/android/android-original.svg` },
      { name: 'HTML5',   icon: `${DEVICON}/html5/html5-original.svg` },
    ],
  },
];

export const whatIDo = ['Business Analysis', 'Workflow Automation', 'Solutions Engineering', 'AI Workflows'] as const;

export const impactItems = [
  {
    metric: '100+',
    title: 'Automation modules',
    description: 'Leads, visits, quotations, approvals, dashboards, and data management systems.',
  },
  {
    metric: '70%',
    title: 'Manual work automated',
    description: 'Designed rule-driven workflows that reduced repetitive operations and turnaround time.',
  },
  {
    metric: '50%',
    title: 'Faster implementation',
    description: 'Created reusable logic templates and modular patterns for repeatable delivery.',
  },
] as const;

export type CapabilityItem = {
  title: string;
  tags: string[];
};

export const capabilities: CapabilityItem[] = [
  {
    title: 'Business Analysis',
    tags: ['Requirement Gathering', 'Process Mapping', 'BRD / FRD', 'User Stories', 'Acceptance Criteria', 'Root Cause Analysis', 'Change Management'],
  },
  {
    title: 'Solutions Engineering',
    tags: ['Workflow Automation', 'Rule Engine Design', 'System Configuration', 'Logic Building', 'Optimization', 'Integrations'],
  },
  {
    title: 'Soft Skills',
    tags: ['Stakeholder Management', 'Client Communication', 'Problem Solving', 'Critical Thinking'],
  },
];

export type CommandItem = {
  label: string;
  shortcut: string;
  target?: string;
  href?: string;
};

export const commands: CommandItem[] = [
  { label: 'Home', shortcut: 'H', target: '#home' },
  { label: 'Experience', shortcut: 'W', target: '#work' },
  { label: 'Capabilities', shortcut: 'S', target: '#skills' },
  { label: 'About', shortcut: 'A', target: '#about' },
  { label: 'Open resume', shortcut: 'R', href: '/assets/jay-panchal-resume.pdf' },
  { label: 'Send an email', shortcut: 'E', href: 'mailto:panchalj481@gmail.com' },
];
