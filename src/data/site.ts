/* Monochrome portfolio content — copied from the Figma file
   "Suriya Sivakumar — Monochrome Portfolio" (desktop frame). */
import { links } from './content';

export const nav = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

export const hero = {
  eyebrow: ['Software Engineer', 'Product Builder'],
  title: ['I build digital', 'products with', 'purpose.'],
  lead: "I'm Suriya Sivakumar — a software engineer interested in backend systems, product experiences, workflow automation and AI-enabled tools.",
  focus: ['Backend', 'Automation', 'AI', 'Product building'],
  caption: 'Independent thinking. Practical engineering.',
  pillars: ['Engineering', 'Product thinking', 'Automation', 'AI experiments'],
};

export interface Project {
  kind: string;
  title: string;
  summary: string;
  tags: string[];
  href?: string;
}

export const work = {
  title: ['Built with curiosity.', 'Shipped with intention.'],
  note: 'Products, prototypes and workflow systems — built to solve real problems and sharpen the craft.',
  projects: [
    {
      kind: 'Personal system',
      title: 'LIFEOS',
      summary: 'A personal workspace connecting money management, reminders, habits and daily planning in one place.',
      tags: ['Expo', 'Product thinking', 'Personal productivity'],
    },
    {
      kind: 'Workflow platform · PoC',
      title: 'Talent Acquisition Platform — PoC',
      summary: 'A Kissflow hiring portal for candidate intake, HR screening, interview scheduling, feedback and pipeline reporting.',
      tags: ['Kissflow', 'Workflow design', 'Reporting'],
    },
    {
      kind: 'AI chatbot',
      title: 'B.I.R.D.',
      summary: 'Business Intelligence and Resource Development — a Python and Flask chatbot prototype.',
      tags: ['Python', 'Flask', 'Conversational AI'],
    },
    {
      kind: 'Web product',
      title: 'CafeQuick',
      summary: 'A deployed web product exploring the journey from a focused product idea through interface and launch.',
      tags: ['Web development', 'Product build'],
      href: 'https://cafequick.vercel.app',
    },
    {
      kind: 'AI application',
      title: 'AI Resume Screener',
      summary: 'A resume screening prototype built with Flask and spaCy to explore structured candidate information processing.',
      tags: ['Python', 'Flask', 'spaCy'],
      href: 'https://github.com/SuriyaSivakumar20/Resume-Screening',
    },
    {
      kind: 'Machine learning',
      title: 'AI Phishing Detection',
      summary: 'A machine-learning project exploring phishing detection using Python and TensorFlow.',
      tags: ['Python', 'TensorFlow', 'Machine learning'],
      href: 'https://github.com/SuriyaSivakumar20/Phishing-Detection',
    },
  ] as Project[],
  more: [
    { title: 'IPv6 Transmission Mechanism', tags: ['Networking'] },
    { title: 'Smart Agriculture Monitoring', tags: ['ESP32', 'IoT'] },
    { title: 'ICCIS', tags: ['Node.js', 'MongoDB', 'Selenium'] },
    { title: 'Invoice Sync Automation', tags: ['Backend', 'Automation'] },
  ],
};

export const about = {
  title: ['Curious by default.', 'Practical by design.'],
  body: 'I like understanding how systems work, spotting friction in everyday processes, and building software that makes them simpler. My work moves between backend engineering, AI experiments, product interfaces and workflow automation.',
  verbs: ['Build', 'Automate', 'Experiment'],
};

export const experience = [
  {
    role: 'Associate Software Engineer',
    company: 'Redkite Solutions',
    summary: 'Working across business applications and low-code workflow solutions, translating operational needs into usable software.',
    tags: ['Business applications', 'Kissflow', 'Workflow design'],
  },
  {
    role: 'Software Development Intern / Pricing',
    company: 'CaratLane / TATA',
    summary: 'Backend engineering in Go within the Pricing team, alongside automation work including Freshservice and invoice-sync workflows.',
    tags: ['Go', 'Backend engineering', 'Automation'],
  },
];

export const toolkit = [
  { label: 'Languages', items: ['Go', 'Python', 'Java', 'C', 'C++', 'JavaScript'] },
  { label: 'Web & Backend', items: ['React', 'Node.js', 'Flask', 'HTML', 'CSS', 'MongoDB'] },
  { label: 'AI & Engineering', items: ['TensorFlow', 'spaCy', 'Scapy', 'Selenium'] },
  { label: 'Platforms & Workflows', items: ['Kissflow', 'Pega', 'ServiceNow'] },
];

export const education = {
  degree: 'B.Tech — Computer Science & Engineering',
  school: 'Manakula Vinayagar Institute of Technology',
  meta: ['Completed', 'July 2026'],
};

export const contact = {
  title: ['Have a useful problem', 'to solve?'],
  body: "I'm interested in thoughtful product work, engineering challenges and ideas worth building.",
  links: [
    { label: 'GitHub', href: links.github },
    { label: 'Portfolio', href: links.site },
    { label: 'LinkedIn', href: links.linkedin },
  ],
  handle: 'github.com/SuriyaSivakumar20',
};
