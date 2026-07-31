export const siteConfig = {
  name: "Rohit Ramesh Ambre",
  shortName: "Rohit Ambre",
  initials: "RA",
  role: "Software Engineer",
  headline: "Software Engineer Building Scalable Backend Systems",
  subheadline:
    "I design, develop, and deliver robust software solutions focused on performance, usability, and business impact.",
  description:
    "Rohit Ramesh Ambre is a Software Engineer at Capgemini specialising in scalable backend services, REST APIs and microservices with Python, FastAPI, Node.js and Drupal — plus GenAI, RAG and data engineering on AWS.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://rohitambre.dev",
  locale: "en_US",
  email: "rohit.ambre@example.com",
  phone: "+91 00000 00000",
  location: "Mumbai, India",
  availability: "Open to backend, full-stack & AI engineering roles",
  currentRole: {
    title: "Software Engineer",
    company: "Capgemini Technology Services",
    since: "Jul 2025",
  },
  education: {
    degree: "B.E. Information Technology",
    institution: "Datta Meghe College of Engineering, University of Mumbai",
    period: "Dec 2021 – May 2025",
    score: "CGPA 7.6 / 10",
  },
  resumeUrl: "/rohit-ambre-resume.pdf",
  keywords: [
    "Rohit Ramesh Ambre",
    "Software Engineer",
    "Backend Developer",
    "Python Developer",
    "FastAPI",
    "REST APIs",
    "Microservices",
    "Next.js",
    "TypeScript",
    "Drupal",
    "GenAI",
    "RAG",
    "AWS",
    "Docker",
    "Portfolio",
  ],
  typewriter: [
    "Software Engineer",
    "Backend & API Developer",
    "Python + FastAPI Specialist",
    "GenAI & RAG Engineer",
    "Cloud & DevOps Practitioner",
  ],
} as const;

export type SocialLink = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "twitter" | "mail" | "code";
  handle: string;
};

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/roxgg2",
    icon: "github",
    handle: "@roxgg2",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rohit-ambre-b0b518260/",
    icon: "linkedin",
    handle: "in/rohit-ambre",
  },
  {
    label: "Email",
    href: "mailto:rohit.ambre@example.com",
    icon: "mail",
    handle: "rohit.ambre@example.com",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export const heroStats = [
  { label: "API Latency Reduced", value: 50, suffix: "%" },
  { label: "Recommendation Accuracy", value: 35, suffix: "%" },
  { label: "Compute Cost Saved", value: 80, suffix: "%" },
  { label: "Resume–Job Match", value: 92, suffix: "%" },
] as const;
