import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-effects";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "mx-auto max-w-3xl items-center text-center" : "items-start",
        className,
      )}
    >
      <Reveal>
        <Badge variant="outline" className="glass px-3 py-1 text-[11px] uppercase tracking-[0.16em]">
          <span className="mr-1 inline-block size-1.5 rounded-full bg-primary" />
          {eyebrow}
        </Badge>
      </Reveal>

      <h2 className="text-3xl font-semibold leading-[1.1] sm:text-4xl md:text-5xl">
        <TextReveal text={title} />
      </h2>

      {description && (
        <Reveal delay={0.12}>
          <p
            className={cn(
              "text-base leading-relaxed text-muted-foreground md:text-lg",
              align === "center" ? "max-w-2xl" : "max-w-2xl",
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
