import type { Metadata } from "next";
import ContactForm from "./ContactForm";
import { ContactIcon } from "./icons";
import { contactLinks } from "./links";

// Keep the title under 60 characters and the description under 160.
const TITLE = "Hire an Independent Software Consultant | Contact Jacob";
const DESCRIPTION =
  "Contact Jacob Homanics, an independent software consultant in Austin, TX. Send a message by email or phone, or reach out on LinkedIn, X, Telegram or text.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    siteName: "Jacob Homanics",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og-image.png?v=2", width: 1200, height: 630, alt: "Jacob Homanics, independent software consultant" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.png?v=2"] },
};

export default function Contact() {
  return (
    <main id="main" className="contact">
      <h1 className="contact-title">Contact Jacob Homanics, independent software consultant in Austin, TX</h1>
      <div className="contact-form">
        <ContactForm />
      </div>
      <section className="contact-direct" aria-labelledby="reach-me">
        <div className="contact-or" aria-hidden="true">
          <hr />
          <span>or</span>
          <hr />
        </div>
        <h2 id="reach-me">How else can I reach you?</h2>
        <p className="contact-answer">You can also reach me on LinkedIn, X, Telegram, email or text.</p>
        <div className="contact-links">
          {contactLinks.map(link => {
            const external = link.url.startsWith("https://");
            return (
              <a
                key={link.label}
                href={link.url}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className={link.label === "Email" ? "contact-link contact-link-wide" : "contact-link"}
              >
                <ContactIcon name={link.label} />
                {link.label}
              </a>
            );
          })}
        </div>
      </section>
    </main>
  );
}
