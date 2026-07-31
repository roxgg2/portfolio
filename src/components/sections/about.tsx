"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  Rocket,
} from "lucide-react";
import { SectionHeading } from "@/components/layout/section-heading";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { Counter } from "@/components/motion/text-effects";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { coreValues } from "@/data/skills";
import { siteConfig } from "@/data/site";

const stats = [
  { label: "API Latency Cut", value: 50, suffix: "%", Icon: Rocket },
  { label: "Recommendation Accuracy", value: 35, suffix: "%", Icon: Layers },
  { label: "Compute Cost Saved", value: 80, suffix: "%", Icon: Briefcase },
  { label: "Resume\u2013Job Match", value: 92, suffix: "%", Icon: Award },
];

const expertise = [
  "Backend services and REST APIs with Python, FastAPI, Flask and Django",
  "Microservice integrations, system design and distributed workflows",
  "Enterprise Drupal engineering and React / Next.js front ends",
  "GenAI and RAG pipelines with OpenAI, Claude and Hugging Face embeddings",
  "Data engineering on AWS S3, Snowflake and dbt with incremental models",
  "Docker, CI/CD pipelines and Linux production debugging",
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-py relative">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 -z-10 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-primary/8 blur-[110px]"
      />
      <div className="container-page">
        <span id="about-heading" className="sr-only">
          About Rohit Ramesh Ambre
        </span>
        <SectionHeading
          eyebrow="About"
          title="Engineering that connects code to business outcomes"
          description="I build software that teams can maintain and businesses can measure — combining product thinking, architectural rigour and a relentless focus on performance."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Profile card */}
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <Card className="card-glow overflow-hidden border-border/70 bg-card/60 p-0 backdrop-blur">
              <div className="relative aspect-[4/3.2] w-full overflow-hidden">
                <Image
                  src="/portrait.svg"
                  alt={`${siteConfig.name} working on software architecture`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
              </div>
              <div className="relative z-10 -mt-10 space-y-5 p-6">
                <div>
                  <h3 className="text-xl font-semibold">{siteConfig.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {siteConfig.currentRole.title} · {siteConfig.currentRole.company}
                  </p>
                </div>

                <dl className="space-y-3 text-sm">
                  <Row Icon={Briefcase} label="Current role">
                    {siteConfig.currentRole.title} at {siteConfig.currentRole.company}
                  </Row>
                  <Row Icon={GraduationCap} label="Education">
                    {siteConfig.education.degree}, University of Mumbai ·{" "}
                    {siteConfig.education.score}
                  </Row>
                  <Row Icon={Cpu} label="Focus">
                    Scalable backend services, REST APIs &amp; applied AI
                  </Row>
                  <Row Icon={Code2} label="Location">
                    {siteConfig.location} · Open to remote
                  </Row>
                </dl>

                <div className="flex flex-wrap gap-2 pt-1">
                  {["Python", "FastAPI", "REST APIs", "Docker", "AWS"].map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          </Reveal>

          {/* Narrative */}
          <div className="flex flex-col gap-8">
            <Reveal delay={0.05} className="space-y-5 text-[15px] leading-relaxed text-muted-foreground md:text-base">
              <p>
                I&apos;m a Software Engineer at{" "}
                <strong className="text-foreground">{siteConfig.currentRole.company}</strong>{" "}
                in Mumbai, where I design and develop{" "}
                <strong className="text-foreground">scalable backend services</strong> using
                Python, Drupal and REST APIs for enterprise applications serving thousands
                of users. My work sits where API design, data access and production
                operations meet.
              </p>
              <p>
                I build microservice-style integrations with ML and NLP services — one of
                which lifted repair recommendation accuracy by 35% — and I redesigned
                backend workflows and RESTful endpoints that cut response latency by 50%
                while improving throughput. Everything ships as Docker containers on Linux
                so releases stay consistent and reproducible.
              </p>
              <p>
                Outside client work I build with GenAI and data: a FastAPI + Next.js resume
                analysis platform using Hugging Face embeddings for semantic candidate–job
                matching, and a Snowflake/dbt ETL pipeline whose incremental design cut
                compute cost by 60–80%. I graduated with a B.E. in Information Technology
                from the University of Mumbai and published a research paper in IRJMETS.
              </p>
            </Reveal>

            {/* Stats */}
            <StaggerGroup className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map(({ label, value, suffix, Icon }) => (
                <StaggerItem key={label}>
                  <div className="glass card-glow h-full rounded-2xl p-4 text-center transition-transform duration-300 hover:-translate-y-1">
                    <Icon className="mx-auto mb-2 size-5 text-primary" aria-hidden="true" />
                    <p className="text-2xl font-semibold tracking-tight">
                      <Counter value={value} suffix={suffix} />
                    </p>
                    <p className="mt-0.5 text-[11px] leading-tight text-muted-foreground">
                      {label}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>

            {/* Expertise */}
            <Reveal delay={0.08}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Technical expertise
              </h3>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {expertise.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.06 }}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </Reveal>

            {/* Values */}
            <Reveal delay={0.1}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                What I value
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {coreValues.map((value) => (
                  <div
                    key={value.title}
                    className="group rounded-2xl border border-border bg-card/50 p-4 transition-colors hover:border-primary/40"
                  >
                    <p className="mb-1.5 text-sm font-semibold transition-colors group-hover:text-primary">
                      {value.title}
                    </p>
                    <p className="text-[13px] leading-relaxed text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({
  Icon,
  label,
  children,
}: {
  Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden={true} />
      <div>
        <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">
          {label}
        </dt>
        <dd className="text-sm">{children}</dd>
      </div>
    </div>
  );
}
