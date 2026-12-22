/* Monochrome portfolio content — copied from the Figma file
   "Suriya Sivakumar — Monochrome Portfolio" (desktop frame). */
import { links } from './content';
import { about as aboutOld, projects as mangaProjects } from './manga';

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const hero = {
  eyebrow: ['Software Engineer', 'Product Builder'],
  title: ['I build digital', 'products with', 'purpose.'],
  lead: "I'm Suriya Sivakumar — a software engineer interested in backend systems, product experiences, workflow automation and AI-enabled tools.",
  focus: ['Backend', 'Automation', 'AI', 'Product building'],
  caption: 'Independent thinking. Practical engineering.',
  pillars: ['Engineering', 'Product thinking', 'Automation', 'AI experiments'],
  ticker: ['Golang', 'Python', 'React', 'Node.js', 'Automation', 'Kissflow', 'TensorFlow', 'REST APIs', 'Workflow design', 'AI experiments'],
};

export interface Project {
  kind: string;
  title: string;
  date?: string;
  summary: string;
  bullets: string[];
  tags: string[];
  image?: string;
  github?: string;
  live?: string;
}

/** Real details come from manga.ts; LIFEOS had none published, so its copy is written from the design's own summary. */
const byId = (id: string) => mangaProjects.find((p) => p.id === id)!;
const fromManga = (id: string, kind: string, image?: string): Project => {
  const p = byId(id);
  return { kind, title: p.title, date: p.date, summary: p.summary ?? '', bullets: p.bullets ?? [], tags: p.stack, image, github: p.github, live: p.live };
};

export const work = {
  title: ['Built with curiosity.', 'Shipped with intention.'],
  note: 'Products, prototypes and workflow systems — built to solve real problems and sharpen the craft.',
  projects: [
    {
      kind: 'Personal system',
      title: 'LIFEOS',
      summary: 'A personal workspace connecting money management, reminders, habits and daily planning in one place.',
      bullets: [
        'One home for spending, reminders, habits and the day’s plan instead of four separate apps.',
        'Mobile-first, built with Expo for everyday use on the phone.',
        'Designed around small daily check-ins rather than heavy data entry.',
      ],
      tags: ['Expo', 'React Native', 'Product thinking', 'Personal productivity'],
    },
    fromManga('FoundersCircle', 'AI platform', '/projects/founderscircle.jpg'),
    fromManga('cafequick', 'Web product', '/projects/cafequick.jpg'),
    fromManga('ctrlclub', 'Interactive web', '/projects/ctrlclub.jpg'),
    fromManga('resume-screener', 'AI application'),
    fromManga('phishing', 'Machine learning'),
  ] as Project[],
  more: [
    { title: 'IPv6 Transmission Mechanism', note: 'Study of how IPv6 traffic is carried across networks.', tags: ['Networking'] },
    { title: 'Smart Agriculture Monitoring', note: 'ESP32 sensor node reporting field conditions.', tags: ['ESP32', 'IoT'] },
    { title: 'ICCIS', note: 'Node.js and MongoDB app with Selenium-driven automation.', tags: ['Node.js', 'MongoDB', 'Selenium'] },
    { title: 'Invoice Sync Automation', note: 'Scripts that keep invoice records in sync between internal systems.', tags: ['Backend', 'Automation'] },
  ],
};

export const about = {
  title: ['Curious by default.', 'Practical by design.'],
  body: 'I like understanding how systems work, spotting friction in everyday processes, and building software that makes them simpler. My work moves between backend engineering, AI experiments, product interfaces and workflow automation.',
  more: aboutOld.intro,
  interests: aboutOld.interests,
  verbs: ['Build', 'Automate', 'Experiment'],
};

export { timeline as experience } from './manga';

export const toolkit = [
  { label: 'Languages', items: ['Go', 'Python', 'Java', 'C', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'Ruby'] },
  { label: 'Web & Backend', items: ['React', 'Node.js', 'Express', 'Flask', 'HTML', 'CSS', 'REST APIs', 'MongoDB', 'MySQL', 'Oracle'] },
  { label: 'AI & Engineering', items: ['TensorFlow', 'Scikit-learn', 'Transformers', 'OpenAI API', 'Pandas', 'NumPy', 'NLP', 'spaCy', 'Scapy', 'Selenium'] },
  { label: 'Platforms & Workflows', items: ['Kissflow', 'Pega', 'ServiceNow', 'Freshservice', 'Git', 'GitHub', 'Docker', 'AWS', 'Vercel', 'Linux', 'Figma'] },
];

export const education = {
  degree: 'B.Tech — Computer Science & Engineering',
  school: 'Manakula Vinayagar Institute of Technology',
  meta: ['2022 — 2026', 'Completed July 2026'],
  details: ['Pondicherry University', 'CGPA 8.32 / 10'],
};

export const contact = {
  title: ['Have a useful problem', 'to solve?'],
  body: "I'm interested in thoughtful product work, engineering challenges and ideas worth building.",
  links: [
    { label: 'GitHub', href: links.github },
    { label: 'Portfolio', href: links.site },
    { label: 'LinkedIn', href: links.linkedin },
    { label: 'Instagram', href: links.instagram },
  ],
  email: links.emailRaw,
  emailHref: links.email,
};
