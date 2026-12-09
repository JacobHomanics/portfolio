import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import TopNav from "./TopNav";

const SITE_URL = "https://jacobhomanics.com";
// Keep under 60 characters. Used for the title tag and the Open Graph and Twitter titles.
const TITLE = "Independent Software Consultant | Custom Software | Austin";
// Keep under 160 characters. Used for the meta description and the Open Graph and Twitter descriptions.
const DESCRIPTION =
  "Independent software consultant in Austin for custom software, website development, website redesign and web app development. I build, fix and maintain apps.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  // The favicon (app/icon.svg) and Apple touch icon (app/apple-icon.png) are picked up automatically.
  openGraph: {
    type: "website",
    siteName: "Jacob Homanics",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og-image.png?v=2", width: 1200, height: 630, alt: "Jacob Homanics, independent software consultant" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png?v=2"],
  },
};

// Structured data describing Jacob as an individual, plus his solo consulting practice as a
// ProfessionalService that he founded and runs. Both share one @id graph so search and AI engines
// treat them as the same person and business, not a separate company.
const PERSON_ID = `${SITE_URL}/#person`;
const BUSINESS_ID = `${SITE_URL}/#business`;
const ADDRESS = { "@type": "PostalAddress", addressLocality: "Austin", addressRegion: "TX", addressCountry: "US" };
const KNOWS_ABOUT = ["Custom software", "Website development", "Website redesign", "Web app development"];
// Keep these names in sync with the services on app/services/page.tsx.
const OFFERS = [
  "Website and web app development",
  "Website and vibe coded app fixes",
  "Website redesign and software modernization",
  "Product maintenance",
].map(name => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, url: `${SITE_URL}/services` } }));
const SAME_AS = [
  "https://www.linkedin.com/in/jacobhomanics",
  "https://x.com/jacobhomanics",
  "https://t.me/jacobhomanics",
  "https://github.com/JacobHomanics",
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Jacob Homanics",
      jobTitle: "Independent Software Consultant",
      knowsAbout: KNOWS_ABOUT,
      makesOffer: OFFERS,
      worksFor: { "@id": BUSINESS_ID },
      email: "homanicsjake@gmail.com",
      telephone: "+17245180234",
      url: SITE_URL,
      image: `${SITE_URL}/og-image.png?v=2`,
      description: DESCRIPTION,
      address: ADDRESS,
      sameAs: SAME_AS,
    },
    {
      "@type": "ProfessionalService",
      "@id": BUSINESS_ID,
      name: "Jacob Homanics",
      description:
        "Independent software consulting practice run by Jacob Homanics: custom software, website development, website redesign, web app development, website fixes, backends and databases.",
      founder: { "@id": PERSON_ID },
      employee: { "@id": PERSON_ID },
      url: SITE_URL,
      image: `${SITE_URL}/og-image.png?v=2`,
      email: "homanicsjake@gmail.com",
      telephone: "+17245180234",
      address: ADDRESS,
      areaServed: { "@type": "City", name: "Austin, TX" },
      knowsAbout: [...KNOWS_ABOUT, "Backends and databases"],
      makesOffer: OFFERS,
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif" }}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <TopNav />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
