import type { Metadata } from "next";
import BrandIcon from "../BrandIcon";
import type { brandIcons } from "../brand-icons";

export const metadata: Metadata = {
  alternates: { canonical: "/faq" },
  // The title tag is inherited from the root layout, so every page shares it.
  // Keep under 160 characters.
  description:
    "Answers to common questions about hiring an independent software consultant in Austin for custom software, website development, redesigns and fixes.",
};

type Tool = { name: string; icon: keyof typeof brandIcons; before?: string };
type Line = { label?: string; prefix?: string; tools: Tool[]; and?: boolean };

// 4 to 6 FAQs. Each question is an h2 phrased the way a client would ask it, with the answer
// directly below: the direct answer first, one idea per line, plain language. Tool names are
// always written as text; the icons are decorative.
const faqs: { question: string; answer?: string; plain?: string[]; lines?: Line[] }[] = [
  {
    question: "What can you help me with?",
    answer: "I help businesses build, fix, redesign and maintain custom software, websites and web apps.",
    // One line per service, then what I build and how.
    plain: [
      "Build websites, web apps and MVPs.",
      "Fix websites and make vibe coded apps production ready.",
      "Redesign websites and modernize legacy software.",
      "Maintain products.",
      "I build websites, mobile apps, backends, databases, video games, VR/AR apps, tooling, smart contracts and blockchain products.",
      "They ship fast and are secure and scalable, built with modern frameworks and AI tools.",
    ],
  },
  {
    question: "How do you charge for your work?",
    lines: [
      {
        prefix: "I'm open to ",
        and: true,
        tools: [
          { name: "hourly rates", icon: "clock" },
          { name: "task-based pricing", icon: "task" },
          { name: "project-based pricing", icon: "project" },
          { name: "monthly retainers", icon: "calendar" },
        ],
      },
    ],
  },
  {
    question: "What AI tools are you most familiar with?",
    lines: [
      {
        and: true,
        tools: [
          { name: "Claude", icon: "claude" },
          { name: "ChatGPT", icon: "openai" },
          { name: "Grok", icon: "grok" },
          { name: "Gemini", icon: "gemini" },
        ],
      },
    ],
  },
  {
    question: "Can you fix my website or vibe coded app?",
    answer: "Yes. I fix websites and vibe coded apps and make them secure, scalable and production ready.",
    plain: [
      "I start by reviewing the code, security and hosting.",
      "Then I fix bugs, clean up the structure and set it up to handle real users.",
    ],
  },
  {
    question: "What frameworks are you most familiar with?",
    lines: [
      {
        tools: [
          { name: "React", icon: "react" },
          { name: "React Native", icon: "react" },
          { name: "Vite", icon: "vite" },
          { name: "Next.js", icon: "nextjs" },
          { name: "Expo", icon: "expo" },
        ],
      },
    ],
  },
  {
    question: "What backend technologies are you familiar with?",
    // One idea per line.
    lines: [
      {
        label: "Backend and databases",
        tools: [
          { name: "Convex", icon: "convex" },
          { name: "Supabase", icon: "supabase" },
          { name: "Prisma", icon: "prisma" },
          { name: "MongoDB", icon: "mongodb" },
          { name: "PostgreSQL", icon: "postgresql" },
        ],
      },
      {
        label: "Hosting",
        tools: [
          { name: "Vercel", icon: "vercel" },
          { name: "Cloudflare", icon: "cloudflare" },
        ],
      },
    ],
  },
];

/** The same sentence ToolLine shows, as plain text for the structured data. */
function lineText(line: Line) {
  const last = line.tools.length - 1;
  const names = line.tools
    .map((tool, i) => `${tool.before ?? (i === 0 ? "" : ", ")}${line.and && i === last ? "and " : ""}${tool.name}`)
    .join("");
  return `${line.label ? `${line.label}: ` : ""}${line.prefix ?? ""}${names}.`;
}

function answerText(item: (typeof faqs)[number]) {
  return [item.answer, ...(item.plain ?? []), ...(item.lines ?? []).map(lineText)].filter(Boolean).join(" ");
}

// FAQPage structured data. It must match the answers shown on the page.
const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(item => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: answerText(item) },
  })),
};

function ToolLine({ line }: { line: Line }) {
  const last = line.tools.length - 1;
  return (
    <p style={{ margin: "0 0 4px", lineHeight: 1.9 }}>
      {line.label ? `${line.label}: ` : null}
      {line.prefix}
      {line.tools.map((tool, i) => (
        <span key={tool.name}>
          {tool.before ?? (i === 0 ? "" : ", ")}
          {line.and && i === last ? "and " : null}
          <span className="tool">
            <BrandIcon name={tool.icon} />
            {tool.name}
          </span>
        </span>
      ))}
      .
    </p>
  );
}

export default function FAQ() {
  return (
    <main id="main" style={{ maxWidth: 680, margin: "0 auto", padding: "32px 16px" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <h1 style={{ margin: "0 0 24px", fontSize: 28, lineHeight: 1.2 }}>
        Frequently asked questions about working with an independent software consultant
      </h1>
      {faqs.map(item => (
        <section key={item.question} style={{ marginBottom: 20 }}>
          <h2 style={{ margin: "0 0 8px", fontSize: 20 }}>{item.question}</h2>
          {item.answer ? <p style={{ margin: 0, lineHeight: 1.5 }}>{item.answer}</p> : null}
          {item.plain?.map(line => (
            <p key={line} style={{ margin: 0, lineHeight: 1.5 }}>
              {line}
            </p>
          ))}
          {item.lines?.map((line, i) => (
            <ToolLine key={i} line={line} />
          ))}
        </section>
      ))}
    </main>
  );
}
