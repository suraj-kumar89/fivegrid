import type { Metadata } from "next";
import ThankYouName from "@/components/thank-you/ThankYouName";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false, follow: false },
  alternates: { canonical: "/thank-you" },
};

export default function ThankYouPage() {
  return (
    <div className="typ">
      <header className="nav">
        <a href="/" aria-label="Fivegrids Technologies home">
          <img src="/logo-light.png" alt="Fivegrids Technologies" width="844" height="254" />
        </a>
        <a className="back" href="/">
          Back to home
        </a>
      </header>
      <main>
        <div className="tick" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
        <span className="label">Request received</span>
        <ThankYouName />
        <p className="lead">
          Your request for a free project plan is with our team. Here is exactly what happens next.
        </p>
        <div className="steps">
          <div className="st now">
            <small>Now</small>
            <div>
              <b>Your details are with us</b>
              <p>A senior member of the team reviews what you want to build.</p>
            </div>
          </div>
          <div className="st">
            <small>Within 1 working day</small>
            <div>
              <b>We call you</b>
              <p>A 20 minute call to understand your business, goals and deadline. Keep your phone close.</p>
            </div>
          </div>
          <div className="st">
            <small>Within 48 hours</small>
            <div>
              <b>You get a written plan</b>
              <p>Pages or screens, features, integrations and a week by week timeline.</p>
            </div>
          </div>
          <div className="st">
            <small>Then</small>
            <div>
              <b>You get a fixed quote</b>
              <p>One clear price. You decide in your own time, with no pressure.</p>
            </div>
          </div>
        </div>
        <div className="acts">
          <a className="btn solid" href="/#work">
            See what we build{" "}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a className="btn line" href="/#faq">
            Read the FAQ
          </a>
        </div>
        <p className="note">Fivegrids Technologies · Noida, Delhi NCR, India</p>
      </main>
    </div>
  );
}
