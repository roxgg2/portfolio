import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-[70svh] place-items-center px-6 pt-32">
      <div className="flex max-w-md flex-col items-center gap-5 text-center">
        <span className="grid size-16 place-items-center rounded-2xl bg-primary/12 text-primary">
          <Compass className="size-7" aria-hidden="true" />
        </span>
        <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s
          get you back to something useful.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild variant="gradient">
            <Link href="/">
              <ArrowLeft aria-hidden="true" />
              Back to portfolio
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/#projects">View projects</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
