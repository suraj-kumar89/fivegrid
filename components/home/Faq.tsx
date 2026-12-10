export default function Faq() {
  return (
    <section className="band" id="faq" style={{ paddingTop: "0" }}>
      <div className="wrap faq">
        <div className="rv">
          <span className="label">FAQ</span>
          <h2 style={{ marginTop: "26px" }}>
            <span className="silver">Before you</span>
            <br />
            <span className="muted">decide.</span>
          </h2>
          <p className="lead" style={{ marginTop: "24px" }}>
            The questions founders ask us most. Still unsure? Ask us on the call and you will get a straight answer.
          </p>
        </div>
        <div className="rv" id="qa">
          <details>
            <summary>Why not build an in house team instead?</summary>
            <p>
              Hiring designers, developers and a growth lead takes months and a fixed monthly payroll. We give you that
              full team from week one, and many clients later hire in house with our documentation and handover.
            </p>
          </details>
          <details>
            <summary>Who do you usually work with?</summary>
            <p>
              Established and fast growing businesses where the website, app or automation directly drives revenue: D2C
              brands, real estate, healthcare, education, B2B and funded startups.
            </p>
          </details>
          <details>
            <summary>What does a project cost?</summary>
            <p>
              It depends on scope, features and integrations. After a short call you get a written plan and a fixed
              quote, free, so you know the full cost before you decide anything.
            </p>
          </details>
          <details>
            <summary>How do payments work?</summary>
            <p>Payments are split into milestones tied to delivery, so you pay as you see the work progress.</p>
          </details>
          <details>
            <summary>What if the project runs late?</summary>
            <p>
              You get a written week by week timeline and a working demo every week, so you see progress, and any risk
              to the date, as it happens rather than at the end.
            </p>
          </details>
          <details>
            <summary>How long does a project take?</summary>
            <p>
              A company website takes about 3 to 5 weeks, an ecommerce store 4 to 8 weeks and a mobile app 8 to 16
              weeks. The planner above gives a quick estimate.
            </p>
          </details>
          <details>
            <summary>Can you improve our existing website instead of rebuilding it?</summary>
            <p>
              Yes. We often start with an audit of speed, tracking and conversion, then recommend whether to improve,
              rebuild or migrate.
            </p>
          </details>
          <details>
            <summary>Will it work with the tools we already use?</summary>
            <p>
              Usually yes. We connect to most CRMs, Google Workspace, Zoho, Tally, Shopify, WhatsApp and payment
              gateways.
            </p>
          </details>
          <details>
            <summary>Who owns the code and accounts?</summary>
            <p>You do. Everything is set up in your name and handed over with documentation.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
