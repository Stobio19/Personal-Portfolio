// Public profile content, based on the CV.
// Privacy: no phone number, ID number, exact dates or internal company details.

export const LINKEDIN_URL = "https://www.linkedin.com/in/samuel-leonardo-tobio-florez";
export const GITHUB_URL = "https://github.com/Stobio19";

// Kept split so the address is not in the static HTML (reduces scraping/spam).
export const EMAIL_PARTS = ["sleonardot2", "gmail.com"] as const;

export type Experience = {
  company: string;
  context?: string;
  roles: { title: string; period: string }[];
  points: string[];
  tags: string[];
};

export const experience: Experience[] = [
  {
    company: "CIDET",
    context: "On assignment to Enel",
    roles: [
      { title: "Senior Professional", period: "May 2026 — Present" },
      { title: "Technologist", period: "Feb 2026 — May 2026" },
    ],
    points: [
      "Develop and maintain internal planning and asset-management web platforms with React and Django.",
      "Manage SAP processes: payment requests, vendor creation, work orders and service acceptance.",
      "Support payment and invoice workflows and the high-voltage permitting and detailed design area.",
    ],
    tags: ["React", "Django", "Python", "SAP"],
  },
  {
    company: "Enel Group",
    roles: [{ title: "Intern", period: "Aug 2025 — Jan 2026" }],
    points: [
      "Contributed to the maintenance and development of an internal planning web application built with React and Django.",
      "Built a Python script to validate server records against the master document list.",
      "Digitized and automated the area's budget management process.",
      "Automated the creation and release of payments, memos and payment requests.",
    ],
    tags: ["React", "Django", "Python", "Automation"],
  },
];

export type Project = {
  name: string;
  period: string;
  description: string;
  url?: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    name: "E-commerce store clone",
    period: "2025",
    description:
      "Interactive Amazon-style storefront built with vanilla JavaScript and DOM manipulation. Uses asynchronous programming for a more responsive UI and local storage to persist the shopping cart.",
    url: "https://stobio19.github.io/amazon-project/",
    tags: ["JavaScript", "HTML", "CSS", "Git"],
  },
  {
    name: "Personal portfolio",
    period: "2024 — 2026",
    description:
      "This site. A responsive, accessible portfolio built with Next.js, React and Tailwind CSS, with light and dark themes.",
    url: GITHUB_URL + "/Personal-Portfolio",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
];

export type Education = {
  degree: string;
  school: string;
  period: string;
  details?: string;
  tags?: string[];
};

export const education: Education[] = [
  {
    degree: "M.Sc. in Artificial Intelligence",
    school: "Universidad de La Sabana",
    period: "2026 — Present",
    tags: ["Natural Language Processing", "Deep Learning", "Project Management"],
  },
  {
    degree: "B.S. in Systems and Computer Engineering",
    school: "Universidad Tecnológica de Bolívar",
    period: "2021 — 2026",
    details: "Emphasis in Artificial Intelligence and Software Development. GPA 4.26 / 5.0.",
    tags: [
      "Data Structures",
      "Algorithms and Complexity",
      "Object-Oriented Programming",
      "Artificial Intelligence",
      "Statistics",
    ],
  },
  {
    degree: "English Program",
    school: "Centro Colombo Americano",
    period: "2024 — 2025",
  },
];

export type Certification = { name: string; issuer: string; year: string };

export const certifications: Certification[] = [
  { name: "Aptis General — CEFR C", issuer: "British Council", year: "2025" },
  { name: "Extract, Transform and Load Data in Power BI", issuer: "Coursera", year: "2025" },
  { name: "Harnessing the Power of Data with Power BI", issuer: "Coursera", year: "2025" },
  { name: "Preparing Data for Analysis with Microsoft Excel", issuer: "Coursera", year: "2025" },
  { name: "Django Web Framework", issuer: "Coursera", year: "2025" },
  { name: "Introduction to Back-End Development", issuer: "Coursera", year: "2025" },
  { name: "EF SET English Certificate — C1", issuer: "EF", year: "2025" },
  {
    name: "Artificial Intelligence Bootcamp — Intermediate",
    issuer: "Universidad Tecnológica de Bolívar",
    year: "2024",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Programming",
    items: ["Python", "SQL", "JavaScript", "HTML", "CSS", "React", "Django", "Tailwind CSS", "Java", "C++"],
  },
  {
    group: "Data & reporting",
    items: ["Excel", "Power BI", "SQL", "Dashboards", "Data cleaning"],
  },
  {
    group: "Automation & tools",
    items: ["Power Automate", "Jupyter Notebooks", "Git", "Figma", "SAP"],
  },
];
