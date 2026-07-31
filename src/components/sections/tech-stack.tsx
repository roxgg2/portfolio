"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { skillCategories, skills, type SkillCategory } from "@/data/skills";
import { cn } from "@/lib/utils";

type Filter = "All" | SkillCategory;
const filters: Filter[] = ["All", ...skillCategories];

export function TechStack() {
  const [filter, setFilter] = React.useState<Filter>("All");
  const visible = React.useMemo(
    () => (filter === "All" ? skills : skills.filter((s) => s.category === filter)),
    [filter],
  );

  return (
    <section id="skills" aria-labelledby="skills-heading" className="section-py relative">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-1/4 -z-10 h-80 bg-[radial-gradient(ellipse_at_center,hsl(var(--accent)/0.10),transparent_65%)]"
      />
      <div className="container-page">
        <span id="skills-heading" className="sr-only">
          Technology stack
        </span>
        <SectionHeading
          eyebrow="Tech Stack"
          title="The tools I use to ship production software"
          description="A pragmatic toolkit chosen for reliability at scale — filter by discipline to see proficiency, depth and how I apply each technology."
        />

        {/* Filters */}
        <Reveal delay={0.05} className="mt-12">
          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="no-scrollbar mx-auto flex max-w-full snap-x gap-2 overflow-x-auto pb-1 md:justify-center"
          >
            {filters.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={cn(
                    "relative shrink-0 snap-start rounded-full border px-4 py-2 text-[13px] font-medium transition-colors",
                    active
                      ? "border-transparent text-primary-foreground"
                      : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-filter"
                      className="absolute inset-0 -z-10 rounded-full bg-[linear-gradient(100deg,hsl(var(--primary)),hsl(var(--violet)))]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item}
                  <span className="ml-1.5 text-[11px] opacity-70">
                    {item === "All"
                      ? skills.length
                      : skills.filter((s) => s.category === item).length}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Grid */}
        <motion.ul
          layout
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((skill, index) => (
              <motion.li
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.42, delay: Math.min(index * 0.035, 0.35) }}
                className="group"
              >
                <article className="card-glow relative h-full overflow-hidden rounded-2xl border border-border bg-card/60 p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/10">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="grid size-11 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,hsl(var(--primary)/0.16),hsl(var(--violet)/0.16))] text-sm font-bold text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                    >
                      {skill.name.slice(0, 2).toUpperCase()}
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold leading-tight">
                        {skill.name}
                      </h3>
                      <p className="text-[11px] text-muted-foreground">
                        {skill.category}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
                    {skill.blurb}
                  </p>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {/* Marquee */}
        <Reveal delay={0.1} className="mt-14">
          <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
            <div className="animate-marquee flex w-max gap-3">
              {[...skills, ...skills].map((skill, i) => (
                <span
                  key={`${skill.name}-${i}`}
                  className="whitespace-nowrap rounded-full border border-border bg-card/50 px-4 py-2 text-xs text-muted-foreground"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
