import type { Metadata } from "next";
import "./globals.css";
import TopNav from "./TopNav";

const SITE_URL = "https://jacobhomanics.com";
// Keep under 60 characters. Used for the title tag and the Open Graph and Twitter titles.
const TITLE = "Software Engineer | Build, Fix, Scale & Maintain Your App";
// Keep under 160 characters. Used for the meta description and the Open Graph and Twitter descriptions.
const DESCRIPTION =
  "Software engineer consultant who builds MVPs, makes vibe coded apps production ready, modernizes legacy software, and maintains products.";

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
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Jacob Homanics, software engineer consultant" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

// Structured data so search engines can associate the logo with the site.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Jacob Homanics",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/og-image.png`,
  description: DESCRIPTION,
  address: { "@type": "PostalAddress", addressLocality: "Austin", addressRegion: "TX", addressCountry: "US" },
  sameAs: ["https://www.linkedin.com/in/jacobhomanics", "https://x.com/jacobhomanics", "https://t.me/jacobhomanics"],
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
      </body>
    </html>
  );
}
