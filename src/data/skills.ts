export const skillCategories = [
  "Languages",
  "Backend",
  "Frontend",
  "Databases",
  "Cloud & DevOps",
  "GenAI & AI",
] as const;

export type SkillCategory = (typeof skillCategories)[number];

export type Skill = {
  name: string;
  category: SkillCategory;
  blurb: string;
};

export const skills: Skill[] = [
  // Languages
  {
    name: "Python",
    category: "Languages",
    blurb: "Backend services, ML/NLP integrations, automation and data pipelines.",
  },
  {
    name: "TypeScript",
    category: "Languages",
    blurb: "Type-safe React and Next.js applications with strict compiler settings.",
  },
  {
    name: "JavaScript",
    category: "Languages",
    blurb: "Modern ES modules, async patterns and Node.js runtime work.",
  },
  {
    name: "SQL",
    category: "Languages",
    blurb: "Query tuning, indexing strategy and analytical models in MySQL and Snowflake.",
  },
  {
    name: "HTML5",
    category: "Languages",
    blurb: "Semantic, accessible markup as the foundation of every interface.",
  },
  {
    name: "CSS3",
    category: "Languages",
    blurb: "Responsive layouts, design tokens and modern layout primitives.",
  },

  // Backend
  {
    name: "FastAPI",
    category: "Backend",
    blurb: "High-performance async APIs with Pydantic validation and OpenAPI contracts.",
  },
  {
    name: "Flask",
    category: "Backend",
    blurb: "Lightweight services and internal tooling with a minimal footprint.",
  },
  {
    name: "Django",
    category: "Backend",
    blurb: "Batteries-included applications with ORM modelling and admin workflows.",
  },
  {
    name: "Node.js",
    category: "Backend",
    blurb: "Service endpoints, tooling and build pipelines on the JavaScript runtime.",
  },
  {
    name: "REST APIs",
    category: "Backend",
    blurb: "Versioned, well-documented API design with predictable error contracts.",
  },
  {
    name: "Microservices",
    category: "Backend",
    blurb: "Service decomposition, integration patterns and inter-service contracts.",
  },
  {
    name: "System Design",
    category: "Backend",
    blurb: "Scalability, caching layers, queues and failure-mode planning.",
  },
  {
    name: "JWT / OAuth 2.0",
    category: "Backend",
    blurb: "Token-based authentication, refresh flows and RBAC authorisation.",
  },

  // Frontend
  {
    name: "React.js",
    category: "Frontend",
    blurb: "Component architecture, hooks and predictable state management.",
  },
  {
    name: "Next.js",
    category: "Frontend",
    blurb: "App Router, server components, streaming and edge-ready rendering.",
  },
  {
    name: "Drupal",
    category: "Frontend",
    blurb: "Enterprise CMS engineering, custom modules and JSON:API integrations.",
  },

  // Databases
  {
    name: "MySQL",
    category: "Databases",
    blurb: "Relational schema design, indexing and slow-query elimination.",
  },
  {
    name: "MongoDB",
    category: "Databases",
    blurb: "Document modelling, aggregation pipelines and flexible schemas.",
  },
  {
    name: "Snowflake",
    category: "Databases",
    blurb: "Warehouse modelling, incremental loads and compute cost optimisation.",
  },
  {
    name: "Firebase",
    category: "Databases",
    blurb: "Auth, realtime data and rapid product prototyping.",
  },

  // Cloud & DevOps
  {
    name: "AWS (EC2, S3)",
    category: "Cloud & DevOps",
    blurb: "Compute provisioning, object storage and cost-aware architecture.",
  },
  {
    name: "Docker",
    category: "Cloud & DevOps",
    blurb: "Containerised builds and reproducible deployments across environments.",
  },
  {
    name: "CI/CD Pipelines",
    category: "Cloud & DevOps",
    blurb: "Automated test, build and release workflows with quality gates.",
  },
  {
    name: "Linux (Ubuntu)",
    category: "Cloud & DevOps",
    blurb: "Server administration, shell scripting and production troubleshooting.",
  },
  {
    name: "Git",
    category: "Cloud & DevOps",
    blurb: "Trunk-based workflows, clean history and review-driven collaboration.",
  },

  // GenAI & AI
  {
    name: "OpenAI GPT",
    category: "GenAI & AI",
    blurb: "Prompt design, function calling and cost-aware LLM integration.",
  },
  {
    name: "Claude",
    category: "GenAI & AI",
    blurb: "Long-context reasoning workflows and structured output generation.",
  },
  {
    name: "Hugging Face",
    category: "GenAI & AI",
    blurb: "Transformer embeddings, model hosting and semantic similarity search.",
  },
  {
    name: "RAG",
    category: "GenAI & AI",
    blurb: "Chunking, vector retrieval and grounded generation pipelines.",
  },
  {
    name: "NLP",
    category: "GenAI & AI",
    blurb: "Entity extraction, text classification and semantic matching.",
  },
  {
    name: "Deep Learning / CNNs",
    category: "GenAI & AI",
    blurb: "Convolutional image classification, training loops and evaluation.",
  },
];

// export const coreValues = [
//   {
//     title: "Measure before optimising",
//     description:
//       "Profile the bottleneck first — latency, query plans and payload size — then change exactly what the data points to.",
//   },
//   {
//     title: "Design for the on-call engineer",
//     description:
//       "Clear contracts, structured logging and reproducible containers so production incidents resolve in minutes, not hours.",
//   },
//   {
//     title: "Ship AI that is grounded",
//     description:
//       "Retrieval, evaluation and guardrails around every model call so results stay accurate, explainable and affordable.",
//   },
//   {
//     title: "Automate the repeatable",
//     description:
//       "Shell scripts, CI/CD pipelines and metadata-driven transformations replace manual, error-prone steps.",
//   },
// ];
