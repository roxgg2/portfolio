"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/interactive";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projectCategories, projects, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";

type Filter = "All" | ProjectCategory;
const filters: Filter[] = ["All", ...projectCategories];

export function Projects() {
  const [filter, setFilter] = React.useState<Filter>("All");
  const visible = React.useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section id="projects" aria-labelledby="projects-heading" className="section-py relative">
      <div className="container-page">
        <span id="projects-heading" className="sr-only">
          Featured projects
        </span>
        <SectionHeading
          eyebrow="Featured Projects"
          title="Products built to perform under real load"
          description="Selected work across applied GenAI, data engineering and deep learning — each with measurable outcomes."
        />

        <Reveal delay={0.05} className="mt-12">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="no-scrollbar flex gap-2 overflow-x-auto pb-1 md:justify-center"
          >
            {filters.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item)}
                  className={cn(
                    "relative shrink-0 rounded-full border px-4 py-2 text-[13px] font-medium transition-colors",
                    active
                      ? "border-transparent text-primary-foreground"
                      : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 -z-10 rounded-full bg-[linear-gradient(100deg,hsl(var(--primary)),hsl(var(--accent)))]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item}
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.ul layout className="mt-10 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => {
              const featured = index === 0 && filter === "All";
              return (
              <motion.li
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.3) }}
                className={cn(featured && "md:col-span-2")}
              >
                <TiltCard className="group h-full rounded-3xl" intensity={featured ? 4 : 7}>
                  <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card/70 backdrop-blur transition-shadow duration-300 group-hover:shadow-2xl group-hover:shadow-primary/10">
                    <div
                      className={cn(
                        "relative overflow-hidden",
                        featured ? "aspect-[21/9]" : "aspect-[16/9]",
                      )}
                    >
                      <div
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-0 bg-gradient-to-br opacity-90",
                          project.accent,
                        )}
                      />
                      <Image
                        src={project.image}
                        alt={`${project.title} — ${project.tagline}`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 620px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                      <div className="absolute left-4 top-4">
                        <Badge className="glass-strong">{project.category}</Badge>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col gap-4 p-6">
                      <div>
                        <h3 className="text-xl font-semibold leading-tight transition-colors group-hover:text-primary">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {project.tagline}
                        </p>
                      </div>

                      <p className="text-[13px] leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>

                      <ul className="space-y-1.5">
                        {project.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 text-[13px] text-muted-foreground"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[7px] size-1.5 shrink-0 rounded-full bg-primary"
                            />
                            {h}
                          </li>
                        ))}
                      </ul>

                      <dl className="grid grid-cols-3 gap-2 rounded-xl border border-border bg-background/50 p-3">
                        {project.metrics.map((metric) => (
                          <div key={metric.label} className="text-center">
                            <dd className="text-base font-semibold text-gradient">
                              {metric.value}
                            </dd>
                            <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">
                              {metric.label}
                            </dt>
                          </div>
                        ))}
                      </dl>

                      <ul className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <li key={tech}>
                            <Badge variant="secondary">{tech}</Badge>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto flex flex-wrap gap-2 pt-2">
                        {project.demo && (
                          <Button asChild size="sm" variant="gradient">
                            <a href={project.demo} target="_blank" rel="noopener noreferrer">
                              Live Demo
                              <ArrowUpRight aria-hidden="true" />
                              <span className="sr-only">for {project.title}</span>
                            </a>
                          </Button>
                        )}
                        {project.github && (
                          <Button asChild size="sm" variant="outline">
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Github aria-hidden="true" />
                              Source
                              <span className="sr-only">code for {project.title}</span>
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
