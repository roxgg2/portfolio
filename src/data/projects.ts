export const projectCategories = [
  "AI & GenAI",
  "Data Engineering",
  "Deep Learning",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  year: string;
  featured: boolean;
  image: string;
  accent: string;
  stack: string[];
  highlights: string[];
  metrics: { label: string; value: string }[];
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "ai-powered-resume-builder",
    title: "AI Powered Resume Builder",
    tagline: "Semantic resume analysis and candidate–job matching at scale",
    description:
      "A scalable AI resume analysis platform built on FastAPI microservices with a Next.js and TypeScript front end. It parses resumes, extracts skills and scores ATS alignment using Hugging Face embeddings and vector similarity search.",
    category: "AI & GenAI",
    year: "2025",
    featured: true,
    image: "/projects/atlas.svg",
    accent: "from-blue-500/25 via-violet-500/20 to-cyan-400/25",
    stack: [
      "FastAPI",
      "Python",
      "Next.js",
      "TypeScript",
      "Hugging Face",
      "Vector Search",
      "REST APIs",
    ],
    highlights: [
      "FastAPI microservices for resume parsing, skill extraction and ATS scoring.",
      "Semantic search and candidate–job matching using transformer embeddings and vector similarity.",
      "Typed Next.js front end consuming versioned REST endpoints.",
    ],
    metrics: [
      { label: "Match accuracy", value: "92%" },
      { label: "Architecture", value: "Microservices" },
      { label: "Embeddings", value: "Hugging Face" },
    ],
  },
  {
    slug: "airbnb-data-engineering-pipeline",
    title: "Airbnb Data Engineering Pipeline",
    tagline: "Production-grade ETL on AWS S3, Snowflake and dbt",
    description:
      "A metadata-driven ETL pipeline that ingests large-scale Airbnb datasets into Snowflake via AWS S3, models them with dbt, and serves analytical workloads and business reporting with aggressive incremental processing.",
    category: "Data Engineering",
    year: "2024",
    featured: true,
    image: "/projects/helios.svg",
    accent: "from-cyan-400/25 via-blue-500/20 to-emerald-400/20",
    stack: ["AWS S3", "Snowflake", "dbt", "SQL", "Python", "ETL"],
    highlights: [
      "Production-grade ETL pipeline processing large-scale Airbnb datasets end to end.",
      "Scalable data models and metadata-driven transformations for analytics and reporting.",
      "Optimised incremental processing to avoid full-table recomputation.",
    ],
    metrics: [
      { label: "Compute cost", value: "-60–80%" },
      { label: "Warehouse", value: "Snowflake" },
      { label: "Modelling", value: "dbt" },
    ],
  },
  {
    slug: "plant-identification-deep-learning",
    title: "Plant Identification Using Deep Learning",
    tagline: "CNN-based medicinal plant recognition with remedy mapping",
    description:
      "A medicinal plant identification system built on convolutional neural networks, combined with Firebase authentication, backend APIs and NLP-based disease-to-remedy mapping. The work was published as a research paper in the IRJMETS journal.",
    category: "Deep Learning",
    year: "2024",
    featured: true,
    image: "/projects/meridian.svg",
    accent: "from-emerald-400/25 via-teal-400/20 to-blue-500/20",
    stack: ["Python", "CNN", "Deep Learning", "NLP", "Firebase", "REST APIs"],
    highlights: [
      "CNN image-classification model for medicinal plant identification.",
      "Firebase authentication plus backend APIs for a complete product flow.",
      "NLP-based mapping from identified disease to suggested remedy.",
    ],
    metrics: [
      { label: "Classification accuracy", value: "90%" },
      { label: "Publication", value: "IRJMETS" },
      { label: "Domain", value: "Healthcare AI" },
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
