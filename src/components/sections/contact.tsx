"use client";

import * as React from "react";
import { ArrowUpRight, Copy, Check, MapPin, Mail, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { SocialIcon } from "@/components/layout/social-icon";
import { siteConfig, socialLinks } from "@/data/site";

export function Contact() {
  const [copied, setCopied] = React.useState(false);

  const copyEmail = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }, []);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-py relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-[28rem] bg-[radial-gradient(ellipse_at_bottom,hsl(var(--primary)/0.14),transparent_70%)]"
      />
      <div className="container-page">
        <span id="contact-heading" className="sr-only">
          Contact
        </span>
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something worth shipping"
          description="The fastest way to reach me is email. I read every message and reply to genuine enquiries within a couple of days."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Primary card */}
          <Reveal>
            <div className="glass-strong card-glow flex h-full flex-col justify-between gap-8 rounded-3xl p-8 md:p-10">
              <div>
                <Badge variant="accent" className="mb-5">
                  <Sparkles className="size-3" aria-hidden="true" />
                  {siteConfig.availability}
                </Badge>
                <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
                  Have a role, a project or a hard backend problem?
                </h3>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                  I&apos;m a {siteConfig.role} at {siteConfig.currentRole.company} working
                  on scalable APIs, microservices and applied AI. If you&apos;re hiring,
                  scoping an integration, or need someone to make a slow system fast —
                  send me a note.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button asChild size="lg" variant="gradient">
                  <a href={`mailto:${siteConfig.email}`}>
                    <Mail aria-hidden="true" />
                    Email me
                  </a>
                </Button>
                <Button size="lg" variant="outline" type="button" onClick={copyEmail}>
                  {copied ? (
                    <Check className="text-emerald-500" aria-hidden="true" />
                  ) : (
                    <Copy aria-hidden="true" />
                  )}
                  {copied ? "Copied" : "Copy address"}
                </Button>
                <span aria-live="polite" className="sr-only">
                  {copied ? "Email address copied to clipboard" : ""}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Channels */}
          <StaggerGroup className="grid gap-6">
            <StaggerItem>
              <div className="rounded-3xl border border-border bg-card/70 p-7 backdrop-blur">
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Direct channels
                </h3>
                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-muted-foreground">Email</dt>
                      <dd>
                        <a
                          href={`mailto:${siteConfig.email}`}
                          className="font-medium transition-colors hover:text-primary"
                        >
                          {siteConfig.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-muted-foreground">Location</dt>
                      <dd className="font-medium">{siteConfig.location} · Open to remote</dd>
                    </div>
                  </div>
                </dl>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="rounded-3xl border border-border bg-card/70 p-7 backdrop-blur">
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Elsewhere
                </h3>
                <ul className="mt-5 grid gap-2">
                  {socialLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="group flex items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 transition-colors hover:border-border hover:bg-secondary/50"
                      >
                        <SocialIcon
                          icon={link.icon}
                          className="size-4 text-muted-foreground transition-colors group-hover:text-primary"
                        />
                        <span className="flex-1 text-sm font-medium">{link.label}</span>
                        <span className="text-xs text-muted-foreground">{link.handle}</span>
                        <ArrowUpRight
                          className="size-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
