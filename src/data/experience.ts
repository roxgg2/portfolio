export type Experience = {
  id: string;
  position: string;
  company: string;
  location: string;
  duration: string;
  type: string;
  summary: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
};

export const experiences: Experience[] = [
  {
    id: "capgemini-se",
    position: "Software Engineer",
    company: "Capgemini Technology Services",
    location: "Mumbai, India",
    duration: "Jul 2025 – Present",
    type: "Full-time",
    summary:
      "Designing and developing scalable backend services and REST APIs that support enterprise applications serving thousands of users, with a focus on latency, reliability and clean production operations.",
    responsibilities: [
      "Design and develop scalable backend services using Python, Drupal and REST APIs for enterprise applications serving thousands of users.",
      "Build and optimise microservice-style integrations with ML/NLP services powering repair recommendations.",
      "Develop high-performance RESTful APIs and backend workflows across the platform.",
      "Deploy and maintain containerised applications using Docker on Linux servers for consistent production releases.",
      "Perform production debugging, root cause analysis and performance optimisation across backend systems and databases.",
    ],
    achievements: [
      "Improved repair recommendation accuracy by 35% through optimised ML/NLP service integrations.",
      "Reduced API response latency by 50% and measurably improved system throughput.",
      "Delivered reliable, repeatable production releases with Docker-based deployment on Linux.",
    ],
    technologies: [
      "Python",
      "Drupal",
      "REST APIs",
      "Microservices",
      "Docker",
      "Linux",
      "MySQL",
      "NLP",
    ],
  },
  {
    id: "education-be-it",
    position: "B.E. Information Technology",
    company: "Datta Meghe College of Engineering, University of Mumbai",
    location: "Mumbai, India",
    duration: "Dec 2021 – May 2025",
    type: "Education",
    summary:
      "Graduated with a CGPA of 7.6 / 10, building a foundation in distributed systems, databases and applied machine learning while shipping full-stack and deep-learning projects.",
    responsibilities: [
      "Studied data structures, algorithms, operating systems, computer networks and database systems.",
      "Specialised coursework in machine learning, deep learning and natural language processing.",
      "Built and deployed full-stack academic projects backed by real APIs and cloud services.",
    ],
    achievements: [
      "Graduated with CGPA 7.6 / 10.",
      "Published a research paper in the IRJMETS journal on an AI-powered healthcare solution.",
      "Delivered a CNN-based medicinal plant identification system achieving 90% classification accuracy.",
    ],
    technologies: [
      "Python",
      "Deep Learning",
      "CNNs",
      "NLP",
      "Firebase",
      "SQL",
    ],
  },
];
