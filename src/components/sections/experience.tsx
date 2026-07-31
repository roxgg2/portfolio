"use client";

import * as React from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Building2, ChevronDown, MapPin, Sparkles, Trophy } from "lucide-react";
import { SectionHeading } from "@/components/layout/section-heading";
import { Badge } from "@/components/ui/badge";
import { experiences } from "@/data/experience";
import { cn } from "@/lib/utils";

export function ExperienceTimeline() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  const [open, setOpen] = React.useState<string | null>(experiences[0].id);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-py relative bg-surface/40"
    >
      <div className="container-page">
        <span id="experience-heading" className="sr-only">
          Professional experience
        </span>
        <SectionHeading
          eyebrow="Experience"
          title="A track record of shipping and scaling"
          description="From a B.E. in Information Technology to shipping production backend services for enterprise applications — the path, the ownership and the measured results."
        />

        <div ref={ref} className="relative mt-16">
          {/* Rail */}
          <div
            aria-hidden="true"
            className="absolute left-[19px] top-2 h-full w-px bg-border md:left-1/2 md:-translate-x-1/2"
          >
            <motion.div
              style={{ scaleY, originY: 0 }}
              className="h-full w-full bg-[linear-gradient(180deg,hsl(var(--primary)),hsl(var(--accent)),hsl(var(--violet)))]"
            />
          </div>

          <ol className="space-y-8">
            {experiences.map((item, index) => {
              const isOpen = open === item.id;
              const left = index % 2 === 0;
              return (
                <li key={item.id} className="relative">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-90px" }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className={cn(
                      "relative pl-12 md:w-[calc(50%-2.25rem)] md:pl-0",
                      left ? "md:mr-auto md:text-right" : "md:ml-auto",
                    )}
                  >
                    {/* Node */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute left-[11px] top-6 z-10 grid size-4 place-items-center rounded-full border-2 border-background bg-primary shadow-[0_0_0_4px_hsl(var(--primary)/0.18)] md:top-8",
                        left ? "md:-right-[2.55rem] md:left-auto" : "md:-left-[2.55rem]",
                      )}
                    />

                    <article
                      className={cn(
                        "card-glow rounded-2xl border border-border bg-card/70 p-5 backdrop-blur transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 md:p-6",
                      )}
                    >
                      <div
                        className={cn(
                          "flex flex-wrap items-center gap-2",
                          left && "md:justify-end",
                        )}
                      >
                        <Badge variant="default">{item.duration}</Badge>
                        <Badge variant="outline">{item.type}</Badge>
                      </div>

                      <h3 className="mt-3 text-lg font-semibold leading-tight md:text-xl">
                        {item.position}
                      </h3>
                      <p
                        className={cn(
                          "mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground",
                          left && "md:justify-end",
                        )}
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Building2 className="size-3.5" aria-hidden="true" />
                          {item.company}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="size-3.5" aria-hidden="true" />
                          {item.location}
                        </span>
                      </p>

                      <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
                        {item.summary}
                      </p>

                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : item.id)}
                        aria-expanded={isOpen}
                        aria-controls={`exp-panel-${item.id}`}
                        className={cn(
                          "mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-primary transition-colors hover:text-primary/80",
                        )}
                      >
                        {isOpen ? "Hide details" : "View details"}
                        <ChevronDown
                          className={cn(
                            "size-4 transition-transform duration-300",
                            isOpen && "rotate-180",
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`exp-panel-${item.id}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="mt-5 space-y-5 border-t border-border pt-5 text-left">
                              <div>
                                <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                                  Responsibilities
                                </h4>
                                <ul className="space-y-1.5">
                                  {item.responsibilities.map((r) => (
                                    <li
                                      key={r}
                                      className="text-[13px] leading-relaxed text-muted-foreground"
                                    >
                                      {r}
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div>
                                <h4 className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                                  <Trophy className="size-3.5 text-amber-500" aria-hidden="true" />
                                  Key achievements
                                </h4>
                                <ul className="space-y-1.5">
                                  {item.achievements.map((a) => (
                                    <li
                                      key={a}
                                      className="text-[13px] font-medium leading-relaxed"
                                    >
                                      {a}
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div>
                                <h4 className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                                  <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
                                  Technologies
                                </h4>
                                <ul className="flex flex-wrap gap-1.5">
                                  {item.technologies.map((tech) => (
                                    <li key={tech}>
                                      <Badge variant="secondary">{tech}</Badge>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </article>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
