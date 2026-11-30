import type { Metadata } from "next";
import Link from "next/link";

// Keep the title under 60 characters and the description under 160.
const TITLE = "Jacob Homanics | Independent Software Consultant | Austin";
const DESCRIPTION =
  "Jacob Homanics is an independent software consultant in Austin who builds custom software, taking web, mobile, game and Web3 products from prototype to launch.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    siteName: "Jacob Homanics",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Jacob Homanics, independent software consultant" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.png"] },
};

// Each heading is a question a client would ask. Each answer leads with the direct answer, one
// idea per line. The copy was supplied and approved by Jacob.
const sections: { question: string; lines?: string[]; bullets?: string[] }[] = [
  {
    question: "Who is Jacob Homanics?",
    lines: [
      "Jacob Homanics is an independent software consultant and full stack engineer based in Austin, Texas.",
      "He takes ideas from prototype to launch.",
      "He has shipped web, mobile, game and Web3 products that generated $240K+ in revenue.",
    ],
  },
  {
    question: "How much experience does Jacob have?",
    lines: ["Jacob has 9+ years of software experience, starting in 2017."],
    bullets: [
      "2017 to 2019: Unity developer at Brandgage, building games, VR/AR experiences and Electron apps for pharmaceutical conferences.",
      "2019 to 2022: independent developer, shipping 3 mobile games, web RPGs and 5 Unity Asset Store tools.",
      "2022 to now: product engineering for Project Venkman, ATX DAO, Bigshot Toyworks, Agora, CarStarz and Disgo.",
    ],
  },
  {
    question: "Who does Jacob work with?",
    lines: [
      "Jacob works with founders, startups and small teams that need more than someone who writes code.",
      "He has spent much of his career taking products from concept to launch in small, fast-moving teams.",
    ],
  },
  {
    question: "What has Jacob built?",
    bullets: [
      "Disgo: maintained apps serving 800+ users and 5 design partners, and worked with the founder to build and pivot the product.",
      "Project Venkman: launched the Bill Murray 1000, which reached 500+ users and $240K+ in revenue, and helped rescue a critical launch.",
      "Bigshot Toyworks: launched products that generated $60K+ in revenue and were promoted in the Coinbase Wallet app.",
      "Agora: built the submission page for OP Atlas, which rewarded 250+ open source developers.",
      "ATX DAO: led a $60K grant to build an open source framework that tracks and rewards trust.",
    ],
  },
  {
    question: "What tools does Jacob use?",
    lines: [
      "TypeScript and JavaScript as languages.",
      "React, React Native, Next.js, Expo and Vite on the front end.",
      "Node.js, Convex, Supabase, Prisma, MongoDB and PostgreSQL on the back end.",
      "Solidity, Unity and C# for Web3 and games.",
      "Vercel, Cloudflare and Google Cloud for hosting.",
    ],
  },
  {
    question: "Has Jacob spoken at events?",
    lines: [
      "Yes. Jacob gave a 14-minute talk with Filecoin at FIL Network Base Austin 23 on bringing decentralized technology into traditional video games.",
    ],
  },
  {
    question: "Where is Jacob based?",
    lines: ["Jacob is based in Austin, Texas, and is open to freelance, contract and consulting work."],
  },
];

export default function About() {
  return (
    <main id="main" className="about">
      <h1>Jacob Homanics, Independent Software Consultant in Austin, TX</h1>
      {sections.map(section => (
        <section key={section.question}>
          <h2>{section.question}</h2>
          {section.lines?.map(line => (
            <p key={line}>{line}</p>
          ))}
          {section.bullets ? (
            <ul>
              {section.bullets.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
      <p>
        Looking to hire Jacob? See <Link href="/services">his services</Link> or read <Link href="/faq">the FAQ</Link>.
      </p>
      <div>
        <Link href="/contact" className="button">
          Let&apos;s talk
        </Link>
      </div>
    </main>
  );
}
