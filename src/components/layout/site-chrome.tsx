"use client";

import * as React from "react";
import { Navbar } from "@/components/layout/navbar";
import { CommandMenu } from "@/components/layout/command-menu";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { AnimatedCursor } from "@/components/layout/animated-cursor";
import { ChatAssistant } from "@/components/chat/chat-assistant";

/** Client-side chrome shared across every route. */
export function SiteChrome() {
  const [commandOpen, setCommandOpen] = React.useState(false);

  return (
    <>
      <ScrollProgress />
      <AnimatedCursor />
      <Navbar onOpenCommand={() => setCommandOpen(true)} />
      <CommandMenu open={commandOpen} onOpenChange={setCommandOpen} />
      <ChatAssistant />
    </>
  );
}
