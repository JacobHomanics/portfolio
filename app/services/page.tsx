import type { Metadata } from "next";
import Link from "next/link";

// Keep the title under 60 characters and the description under 160.
const TITLE = "Freelance Software Services | Build, Fix, Modernize";
const DESCRIPTION =
  "Independent software consultant: I build MVPs, make vibe coded apps production ready, modernize legacy software, and maintain products.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    siteName: "Jacob Homanics",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Jacob Homanics, independent software consultant" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.png"] },
};

// One section per service. Each heading is a question a client would ask, and each answer leads
// with the direct answer, one idea per line. Only facts already on the site are used.
const services = [
  {
    question: "Can you build my MVP?",
    lines: [
      "Yes. I build MVPs for businesses.",
      "I build websites, mobile apps, backends, databases, video games, VR/AR apps, tooling, smart contracts and blockchain products.",
      "They ship fast and are secure and scalable, built with modern frameworks and AI tools.",
    ],
  },
  {
    question: "Can you fix my vibe coded app?",
    lines: [
      "Yes. I take a vibe coded app and make it secure, scalable and production ready.",
      "I start by reviewing the code, security and hosting.",
      "Then I fix bugs, clean up the structure and set it up to handle real users.",
    ],
  },
  {
    question: "Can you modernize my legacy software?",
    lines: ["Yes. I modernize legacy software."],
  },
  {
    question: "Can you maintain my product?",
    lines: ["Yes. I manage and maintain existing products."],
  },
];

export default function Services() {
  return (
    <main id="main" className="services">
      <h1 className="services-title">Freelance software services to build, fix, modernize and maintain your product</h1>
      <div className="services-grid">
        {services.map(service => (
          <section key={service.question} className="service">
            <h2>{service.question}</h2>
            {service.lines.map(line => (
              <p key={line}>{line}</p>
            ))}
          </section>
        ))}
      </div>
      <div className="services-actions">
        <Link href="/contact" className="button">
          Let&apos;s talk
        </Link>
        <Link href="/faq" style={{ fontWeight: 600 }}>
          Read the FAQ
        </Link>
      </div>
    </main>
  );
}
