import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { siteConfig, socialLinks } from "@/data/site";
import { skills } from "@/data/skills";

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.url}/#person`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    image: `${siteConfig.url}/portrait.svg`,
    email: `mailto:${siteConfig.email}`,
    jobTitle: siteConfig.currentRole.title,
    description: siteConfig.description,
    knowsAbout: skills.map((skill) => skill.name),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressCountry: "IN",
    },
    worksFor: {
      "@type": "Organization",
      name: siteConfig.currentRole.company,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: siteConfig.education.institution,
    },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: siteConfig.education.degree,
      recognizedBy: {
        "@type": "CollegeOrUniversity",
        name: siteConfig.education.institution,
      },
    },
    hasOccupation: experiences
      .filter((item) => item.type !== "Education")
      .map((item) => ({
        "@type": "Occupation",
        name: item.position,
        occupationLocation: { "@type": "City", name: item.location },
      })),
    sameAs: socialLinks
      .filter((link) => link.icon !== "mail")
      .map((link) => link.href),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
    inLanguage: "en",
    publisher: { "@id": `${siteConfig.url}/#person` },
  };
}

export function projectsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Featured projects",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: project.title,
        description: project.description,
        url: project.demo ?? project.github ?? siteConfig.url,
        keywords: project.stack.join(", "),
        dateCreated: project.year,
      },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
