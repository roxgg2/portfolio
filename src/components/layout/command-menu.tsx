"use client";

import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import { useTheme } from "next-themes";
import {
  Briefcase,
  Code2,
  Download,
  Github,
  Home,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  User,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { projects } from "@/data/projects";
import { siteConfig, socialLinks } from "@/data/site";

const sections = [
  { label: "Home", href: "#hero", Icon: Home },
  { label: "About", href: "#about", Icon: User },
  { label: "Tech Stack", href: "#skills", Icon: Code2 },
  { label: "Experience", href: "#experience", Icon: Briefcase },
  { label: "Projects", href: "#projects", Icon: Sparkles },
  { label: "Contact", href: "#contact", Icon: Mail },
];

export function CommandMenu({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { setTheme } = useTheme();
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const run = React.useCallback(
    (action: () => void) => {
      onOpenChange(false);
      requestAnimationFrame(action);
    },
    [onOpenChange],
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent hideClose className="overflow-hidden p-0">
        <DialogTitle className="sr-only">Command menu</DialogTitle>
        <DialogDescription className="sr-only">
          Search sections and projects, or run a quick action.
        </DialogDescription>
        <CommandPrimitive
          label="Global command menu"
          className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted-foreground"
        >
          <div className="flex items-center gap-3 border-b border-border px-4">
            <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <CommandPrimitive.Input
              placeholder="Search sections, projects, actions…"
              className="h-14 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <kbd className="hidden rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:block">
              ESC
            </kbd>
          </div>

          <CommandPrimitive.List className="no-scrollbar max-h-[60vh] overflow-y-auto p-2">
            <CommandPrimitive.Empty className="py-10 text-center text-sm text-muted-foreground">
              No results found.
            </CommandPrimitive.Empty>

            <CommandPrimitive.Group heading="Navigate">
              {sections.map(({ label, href, Icon }) => (
                <Item
                  key={href}
                  onSelect={() =>
                    run(() =>
                      document
                        .querySelector(href)
                        ?.scrollIntoView({ behavior: "smooth", block: "start" }),
                    )
                  }
                >
                  <Icon className="size-4 text-muted-foreground" aria-hidden="true" />
                  {label}
                </Item>
              ))}
            </CommandPrimitive.Group>

            <CommandPrimitive.Group heading="Projects">
              {projects.map((project) => (
                <Item
                  key={project.slug}
                  value={`${project.title} ${project.stack.join(" ")}`}
                  onSelect={() =>
                    run(() =>
                      document
                        .querySelector("#projects")
                        ?.scrollIntoView({ behavior: "smooth" }),
                    )
                  }
                >
                  <Sparkles className="size-4 text-muted-foreground" aria-hidden="true" />
                  <span className="truncate">{project.title}</span>
                </Item>
              ))}
            </CommandPrimitive.Group>

            <CommandPrimitive.Group heading="Actions">
              <Item
                onSelect={() =>
                  run(() => {
                    const a = document.createElement("a");
                    a.href = siteConfig.resumeUrl;
                    a.download = "";
                    a.click();
                  })
                }
              >
                <Download className="size-4 text-muted-foreground" aria-hidden="true" />
                Download résumé
              </Item>
              <Item onSelect={() => run(() => setTheme("light"))}>
                <Sun className="size-4 text-muted-foreground" aria-hidden="true" />
                Switch to light theme
              </Item>
              <Item onSelect={() => run(() => setTheme("dark"))}>
                <Moon className="size-4 text-muted-foreground" aria-hidden="true" />
                Switch to dark theme
              </Item>
            </CommandPrimitive.Group>

            <CommandPrimitive.Group heading="Connect">
              {socialLinks.map((social) => (
                <Item
                  key={social.href}
                  value={`${social.label} ${social.handle}`}
                  onSelect={() =>
                    run(() => window.open(social.href, "_blank", "noopener,noreferrer"))
                  }
                >
                  {social.icon === "github" ? (
                    <Github className="size-4 text-muted-foreground" aria-hidden="true" />
                  ) : social.icon === "linkedin" ? (
                    <Linkedin className="size-4 text-muted-foreground" aria-hidden="true" />
                  ) : social.icon === "mail" ? (
                    <Mail className="size-4 text-muted-foreground" aria-hidden="true" />
                  ) : (
                    <Code2 className="size-4 text-muted-foreground" aria-hidden="true" />
                  )}
                  {social.label}
                  <span className="ml-auto shrink-0 text-xs text-muted-foreground">
                    {social.handle}
                  </span>
                </Item>
              ))}
            </CommandPrimitive.Group>
          </CommandPrimitive.List>
        </CommandPrimitive>
      </DialogContent>
    </Dialog>
  );
}

function Item({
  children,
  onSelect,
  value,
}: {
  children: React.ReactNode;
  onSelect: () => void;
  value?: string;
}) {
  return (
    <CommandPrimitive.Item
      value={value}
      onSelect={onSelect}
      className="flex cursor-pointer select-none items-center gap-3 rounded-lg px-3 py-2.5 text-sm outline-none transition-colors data-[selected=true]:bg-secondary data-[selected=true]:text-foreground"
    >
      {children}
    </CommandPrimitive.Item>
  );
}
