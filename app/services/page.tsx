import type { Metadata } from "next";
import Link from "next/link";

// Keep the title under 60 characters and the description under 160.
const TITLE = "Custom Software & Website Development Services";
const DESCRIPTION =
  "Independent software consultant for custom software, website development, web app development and website redesign. I also fix websites and vibe coded apps.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    siteName: "Jacob Homanics",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og-image.png?v=2", width: 1200, height: 630, alt: "Jacob Homanics, independent software consultant" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.png?v=2"] },
};

// One section per service. Each heading is a question a client would ask, and each answer leads
// with the direct answer, one idea per line. Only facts already on the site are used.
const services = [
  {
    name: "Website and web app development",
    question: "Can you build my website or web app?",
    lines: [
      "Yes. I build custom websites, web apps and MVPs for businesses.",
      "I build websites, mobile apps, backends, databases, video games, VR/AR apps, tooling, smart contracts and blockchain products.",
      "They ship fast and are secure and scalable, built with modern frameworks and AI tools.",
    ],
  },
  {
    name: "Website and vibe coded app fixes",
    question: "Can you fix my website or vibe coded app?",
    lines: [
      "Yes. I fix websites and vibe coded apps and make them secure, scalable and production ready.",
      "I start by reviewing the code, security and hosting.",
      "Then I fix bugs, clean up the structure and set it up to handle real users.",
    ],
  },
  {
    name: "Website redesign and software modernization",
    question: "Can you redesign my website or modernize my software?",
    lines: ["Yes. I redesign websites and modernize legacy software."],
  },
  {
    name: "Product maintenance",
    question: "Can you maintain my product?",
    lines: ["Yes. I manage and maintain existing products."],
  },
];

// Service structured data. It must match the services shown on the page.
const serviceStructuredData = services.map(service => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.name,
  description: service.lines.join(" "),
  url: "https://jacobhomanics.com/services",
  provider: { "@type": "Person", "@id": "https://jacobhomanics.com/#person", name: "Jacob Homanics", url: "https://jacobhomanics.com" },
}));

export default function Services() {
  return (
    <main id="main" className="services">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceStructuredData) }} />
      <h1 className="services-title">Custom software, website development and web app development services</h1>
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
