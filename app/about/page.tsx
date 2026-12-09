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
    images: [{ url: "/og-image.png?v=2", width: 1200, height: 630, alt: "Jacob Homanics, independent software consultant" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.png?v=2"] },
};

// Each heading is a question a client would ask. Each answer leads with the direct answer, one
// idea per line. The copy was supplied and approved by Jacob.
const sections: { question: string; lines?: string[]; bullets?: string[] }[] = [
  {
    question: "Who is Jacob Homanics?",
    lines: [
      "Jacob Homanics is an independent software consultant and freelance web and app developer in Austin, Texas.",
      "He builds websites, web and mobile apps, backends and databases, from prototype to launch.",
      "His web, mobile, game and Web3 products have generated $240K+ in revenue.",
      "He is open to freelance, contract and consulting work.",
    ],
  },
  {
    question: "How much experience does Jacob have?",
    lines: ["Jacob has 9+ years of software experience, starting in 2017."],
    bullets: [
      "2017 to 2019: Unity developer at Brandgage, building games, VR/AR and Electron apps.",
      "2019 to 2022: independent developer, shipping 3 mobile games, web RPGs and 5 Unity Asset Store tools.",
      "2022 to now: product engineer for Project Venkman, ATX DAO, Bigshot Toyworks, Agora, CarStarz and Disgo.",
    ],
  },
  {
    question: "What has Jacob built?",
    bullets: [
      "Disgo: maintained apps for 800+ users and 5 design partners, and helped the founder pivot the product.",
      "Project Venkman: launched the Bill Murray 1000, which reached 500+ users and $240K+ in revenue.",
      "Bigshot Toyworks: launched products that earned $60K+ and were promoted in the Coinbase Wallet app.",
      "Agora: built the OP Atlas submission page, which rewarded 250+ open source developers.",
      "ATX DAO: led a $60K grant to build an open source framework that tracks and rewards trust.",
    ],
  },
  {
    question: "What tools does Jacob use?",
    lines: [
      "Jacob builds in TypeScript and JavaScript.",
      "Front end: React, React Native, Next.js, Expo and Vite.",
      "Backends and databases: Node.js, Convex, Supabase, Prisma, MongoDB and PostgreSQL.",
      "Web3 and games: Solidity, Unity and C#.",
      "Hosting: Vercel, Cloudflare and Google Cloud.",
    ],
  },
  {
    question: "Has Jacob spoken at events?",
    lines: [
      "Yes. Jacob spoke with Filecoin at FIL Network Base Austin 23 about bringing decentralized technology into video games.",
    ],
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
