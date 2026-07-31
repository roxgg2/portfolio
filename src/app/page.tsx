import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { TechStack } from "@/components/sections/tech-stack";
import { ExperienceTimeline } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Contact } from "@/components/sections/contact";
import { JsonLd, projectsJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <main id="main">
      <JsonLd data={projectsJsonLd()} />
      <Hero />
      <About />
      <TechStack />
      <ExperienceTimeline />
      <Projects />
      <Contact />
    </main>
  );
}
