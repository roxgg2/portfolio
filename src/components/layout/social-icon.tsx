import { Code2, Github, Linkedin, Mail, Twitter } from "lucide-react";
import type { SocialLink } from "@/data/site";

const map = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  mail: Mail,
  code: Code2,
} as const;

export function SocialIcon({
  icon,
  className,
}: {
  icon: SocialLink["icon"];
  className?: string;
}) {
  const Icon = map[icon];
  return <Icon className={className} aria-hidden="true" />;
}
