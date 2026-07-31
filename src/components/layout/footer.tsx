"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUp, Heart } from "lucide-react";
import { navLinks, siteConfig, socialLinks } from "@/data/site";
import { SocialIcon } from "@/components/layout/social-icon";
import { Button } from "@/components/ui/button";

const builtWith = [
  "Next.js 15",
  "React 19",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Three.js",
  "Radix UI",
  "Vercel",
];

export function Footer() {
  const [showTop, setShowTop] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="relative border-t border-border bg-surface/50">
      <div className="container-page py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <Link href="/" className="flex items-center gap-3" aria-label="Home">
              <span className="grid size-10 place-items-center rounded-xl bg-[linear-gradient(135deg,hsl(var(--primary)),hsl(var(--violet)))] text-sm font-bold text-white">
                {siteConfig.initials}
              </span>
              <span className="text-base font-semibold">{siteConfig.name}</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {siteConfig.subheadline}
            </p>
            <ul className="flex flex-wrap gap-2">
              {socialLinks.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target={social.icon === "mail" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="grid size-10 place-items-center rounded-xl border border-border bg-background/60 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
                  >
                    <SocialIcon icon={social.icon} className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h2 className="mb-4 text-sm font-semibold">Navigation</h2>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 text-sm font-semibold">Built with</h2>
            <ul className="flex flex-wrap gap-2">
              {builtWith.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-border bg-background/60 px-2.5 py-1 text-[11px] text-muted-foreground"
                >
                  {tech}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              Deployed on Vercel with edge caching, image optimisation and
              automated Lighthouse checks in CI.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Designed &amp; engineered with
            <Heart className="size-3.5 fill-red-500 text-red-500" aria-label="love" />
            in {siteConfig.location}
          </p>
        </div>
      </div>

      <Button
        type="button"
        size="icon"
        variant="outline"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-6 left-6 z-40 glass-strong transition-all duration-300 ${
          showTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp className="size-4" />
      </Button>
    </footer>
  );
}
