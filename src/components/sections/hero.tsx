"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Download, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/interactive";
import { TypeWriter } from "@/components/motion/text-effects";
import { SocialIcon } from "@/components/layout/social-icon";
import { siteConfig, socialLinks } from "@/data/site";

const HeroCanvas = dynamic(() => import("@/components/three/hero-canvas"), {
  ssr: false,
});

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      id="hero"
      ref={ref}
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 md:pt-32"
    >
      {/* Ambient background */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-bg opacity-70" />
        <div className="animate-aurora absolute -left-[10%] top-[-15%] size-[46rem] rounded-full bg-primary/20 blur-[120px]" />
        <div className="animate-aurora absolute -right-[12%] top-[10%] size-[38rem] rounded-full bg-violet/20 blur-[130px] [animation-delay:-6s]" />
        <div className="animate-aurora absolute bottom-[-20%] left-1/3 size-[34rem] rounded-full bg-accent/15 blur-[120px] [animation-delay:-11s]" />
        <div className="absolute inset-0 opacity-60">
          <HeroCanvas />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </div>

      <motion.div style={{ y, opacity }} className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Copy */}
          <div className="flex flex-col items-start gap-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="glass flex items-center gap-2.5 rounded-full py-1.5 pl-2 pr-4 text-xs"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-medium text-muted-foreground">
                {siteConfig.availability}
              </span>
            </motion.div>

            <div className="space-y-4">
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-muted-foreground"
              >
                <span>Hi, I&apos;m {siteConfig.name}</span>
                <span className="hidden h-4 w-px bg-border sm:block" />
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  {siteConfig.location}
                </span>
              </motion.p>

              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-[4.1rem]">
                {"Software Engineer".split(" ").map((word, i) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.85, delay: 0.12 + i * 0.08, ease: EASE }}
                    className="mr-[0.28em] inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
                <motion.span
                  initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.85, delay: 0.42, ease: EASE }}
                  className="text-gradient inline-block"
                >
                 
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
                className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
              >
                {siteConfig.subheadline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="flex items-center gap-2 font-mono text-sm text-muted-foreground"
              >
                <Sparkles className="size-4 text-primary" aria-hidden="true" />
                <span className="text-foreground">
                  <TypeWriter words={siteConfig.typewriter} />
                </span>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8, ease: EASE }}
              className="flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <Button asChild size="lg" variant="gradient">
                  <a href="#contact">
                    Contact Me
                    <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
              </Magnetic>
              <Magnetic>
                <Button asChild size="lg" variant="outline">
                  <a href={siteConfig.resumeUrl} download>
                    <Download aria-hidden="true" />
                    Download Resume
                  </a>
                </Button>
              </Magnetic>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9, ease: EASE }}
              className="flex flex-wrap items-center gap-2"
              aria-label="Social profiles"
            >
              {socialLinks.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target={social.icon === "mail" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="grid size-11 place-items-center rounded-xl border border-border bg-background/50 text-muted-foreground backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:text-primary hover:shadow-lg hover:shadow-primary/15"
                  >
                    <SocialIcon icon={social.icon} className="size-[18px]" />
                  </a>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: EASE }}
            className="relative mx-auto w-full max-w-sm lg:max-w-none"
          >
            <div className="animate-float relative aspect-square">
              <div
                aria-hidden="true"
                className="animate-spin-slow absolute inset-0 rounded-[2.5rem] bg-[conic-gradient(from_0deg,hsl(var(--primary)),hsl(var(--accent)),hsl(var(--violet)),hsl(var(--primary)))] opacity-70 blur-md"
              />
              <div className="glass-strong absolute inset-[3px] overflow-hidden rounded-[2.4rem]">
                <Image
                  src="/profile.jpg"
                  alt={`Portrait of ${siteConfig.name}, ${siteConfig.role}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 384px, 460px"
                  className="object-contain"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 via-background/60 to-transparent p-5 pt-14">
                  <p className="text-sm font-semibold">{siteConfig.currentRole.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {siteConfig.currentRole.company} · since{" "}
                    {siteConfig.currentRole.since}
                  </p>
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-primary lg:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.22em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="grid size-9 place-items-center rounded-full border border-border"
        >
          <ArrowDown className="size-4" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
}
