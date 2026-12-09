import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import jake from "../assets/images/jake.jpg";
import ProjectShowcase from "./ProjectShowcase";
import { projects } from "./projects-data";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main
      id="main"
      className="home"
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        textAlign: "center",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Image
          src={jake}
          alt="Jacob Homanics"
          width={48}
          height={48}
          priority
          style={{ borderRadius: "50%", objectFit: "cover" }}
        />
        <div style={{ textAlign: "left" }}>
          <div style={{ fontSize: 20, fontWeight: 600, lineHeight: 1.2 }}>Jacob Homanics</div>
          <div style={{ fontSize: 14, color: "var(--text-muted)" }}>Austin, TX</div>
        </div>
      </div>
      <h1 style={{ margin: 0, fontSize: 24, lineHeight: 1.25, maxWidth: 720 }}>
        Independent Software Consultant for Custom Software, Website Development, Web App Development and Website
        Fixes
      </h1>
      <div className="home-intro">
        <h2 className="home-question">What do you build?</h2>
        <p className="home-lines" style={{ margin: 0, fontSize: 16, fontWeight: 700, maxWidth: 560 }}>
          <span style={{ display: "block" }}>
            I build websites, web and mobile apps, backends and databases, from prototype to launch.
          </span>
          <span style={{ display: "block" }}>
            I also redesign and fix existing websites, and build games, VR/AR and Web3 products.
          </span>
          <span style={{ display: "block" }}>
            My products have generated $240K+ in revenue.
          </span>
          <span style={{ display: "block" }}>
            See <Link href="/services">all my services</Link>.
          </span>
        </p>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Projects by Jacob Homanics",
            itemListElement: projects.map((project, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: { "@type": "CreativeWork", name: project.name, description: project.description, url: project.url },
            })),
          }),
        }}
      />
      <ProjectShowcase />
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <Link
          href="/contact"
          style={{
            padding: "10px 20px",
            background: "#2C3A78",
            border: "1px solid #2C3A78",
            borderRadius: 6,
            color: "#fff",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Let&apos;s talk
        </Link>
        <Link href="/faq" style={{ fontWeight: 600 }}>
          Read the FAQ
        </Link>
      </div>
    </main>
  );
}
