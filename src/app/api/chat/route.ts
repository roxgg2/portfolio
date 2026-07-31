import { NextResponse } from "next/server";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { skills } from "@/data/skills";

export const runtime = "nodejs";

function knowledgeBase() {
  return [
    `Name: ${siteConfig.name}. Role: ${siteConfig.currentRole.title} at ${siteConfig.currentRole.company} since ${siteConfig.currentRole.since}. Location: ${siteConfig.location}. Availability: ${siteConfig.availability}. Email: ${siteConfig.email}.`,
    `Education: ${siteConfig.education.degree}, ${siteConfig.education.institution} (${siteConfig.education.period}), ${siteConfig.education.score}. Published a research paper in the IRJMETS journal.`,
    `Skills: ${skills.map((s) => `${s.name} (${s.category})`).join("; ")}.`,
    `Experience: ${experiences
      .map((e) => `${e.position} at ${e.company} (${e.duration}) — ${e.summary}`)
      .join(" ")}`,
    `Projects: ${projects
      .map((p) => `${p.title} (${p.category}, ${p.year}) — ${p.description}`)
      .join(" ")}`,
  ].join("\n\n");
}

/** Deterministic fallback so the assistant works without any API key. */
function localAnswer(question: string): string {
  const q = question.toLowerCase();

  const has = (...terms: string[]) => terms.some((term) => q.includes(term));

  if (has("hire", "available", "availability", "contact", "email", "reach", "call")) {
    return `${siteConfig.shortName} is ${siteConfig.availability.toLowerCase()}. The fastest route is email at ${siteConfig.email} — he replies to genuine enquiries within a couple of days. You can also book a 30-minute intro call from the contact section.`;
  }

  if (has("stack", "skill", "technolog", "tools", "language", "framework")) {
    const byCategory = new Map<string, string[]>();
    skills.forEach((s) => {
      byCategory.set(s.category, [...(byCategory.get(s.category) ?? []), s.name]);
    });
    return `Here's the stack:\n\n${[...byCategory.entries()]
      .map(([category, names]) => `• ${category}: ${names.join(", ")}`)
      .join("\n")}\n\nStrongest areas are Python and FastAPI for backend services, REST APIs and microservices, with React/Next.js on the front end and applied GenAI (RAG, Hugging Face embeddings) alongside Docker and AWS delivery.`;
  }

  if (has("experience", "work", "career", "job", "company", "capgemini", "role")) {
    return experiences
      .slice(0, 3)
      .map((e) => `• ${e.position} — ${e.company} (${e.duration}): ${e.summary}`)
      .join("\n\n");
  }

  if (has("project", "portfolio", "built", "build", "app")) {
    return projects
      .filter((p) => p.featured)
      .map((p) => `• ${p.title} (${p.year}) — ${p.tagline}. Stack: ${p.stack.join(", ")}.`)
      .join("\n\n");
  }

  if (has("education", "degree", "college", "university", "study", "cgpa")) {
    return `${siteConfig.education.degree} from ${siteConfig.education.institution} (${siteConfig.education.period}), ${siteConfig.education.score}. He also published a research paper in the IRJMETS journal on an AI-powered healthcare solution.`;
  }

  if (has("resume", "cv", "download")) {
    return "You can download the full résumé from the button in the navigation bar or the hero section — it covers experience, skills, projects and education.";
  }

  if (has("who", "about", "introduce", "yourself", "background")) {
    return `${siteConfig.name} is a ${siteConfig.role} at ${siteConfig.currentRole.company} in Mumbai. He builds scalable backend services and REST APIs with Python, FastAPI and Drupal, integrates ML/NLP services into production systems, and ships containerised applications with Docker on Linux. Recent work cut API latency by 50% and lifted recommendation accuracy by 35%.`;
  }

  return `I can answer questions about ${siteConfig.shortName}'s experience, tech stack, projects, case studies, education and availability. Try asking something like "What is his tech stack?" or "Tell me about the AI resume builder." For anything else, email ${siteConfig.email}.`;
}

export async function POST(request: Request) {
  let body: { message?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ reply: "Invalid request." }, { status: 400 });
  }

  const message =
    typeof body.message === "string" ? body.message.slice(0, 800).trim() : "";
  if (!message) {
    return NextResponse.json({ reply: "Please ask a question." }, { status: 400 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ reply: localAnswer(message) });
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
        temperature: 0.3,
        max_tokens: 400,
        messages: [
          {
            role: "system",
            content: `You are the portfolio assistant for ${siteConfig.name}. Answer only from the context below, in a professional, concise and confident tone. Use at most 120 words. If the answer is not in the context, say so and suggest emailing ${siteConfig.email}.\n\nCONTEXT:\n${knowledgeBase()}`,
          },
          { role: "user", content: message },
        ],
      }),
    });

    if (!response.ok) throw new Error("upstream error");

    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const reply = data.choices?.[0]?.message?.content?.trim();
    return NextResponse.json({ reply: reply || localAnswer(message) });
  } catch {
    return NextResponse.json({ reply: localAnswer(message) });
  }
}
