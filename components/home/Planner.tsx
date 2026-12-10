export default function Planner() {
  return (
    <section className="band" id="planner" style={{ paddingTop: "0" }}>
      <div className="wrap">
        <div className="sh">
          <div className="rv">
            <span className="label">Project planner</span>
            <h2>
              <span className="silver">See your timeline</span>
              <br />
              <span className="muted">before you call.</span>
            </h2>
          </div>
          <p className="lead rv">
            Choose what you want to build and what it needs. Send it to us and we turn it into a written plan with exact
            dates and a fixed quote, free.
          </p>
        </div>
        <div className="planner rv">
          <div className="pin">
            <h3>What are we building</h3>
            <div className="opts" id="types" role="group" aria-label="Project type" />
            <h3>What it should include</h3>
            <div className="opts" id="feats" role="group" aria-label="Features" />
          </div>
          <div className="pout" aria-live="polite">
            <span className="label">Estimated timeline</span>
            <div className="wk" id="wk" />
            <div className="tl" id="tl" />
            <div className="inc" id="inc" />
            <a
              className="btn solid"
              href="#contact"
              id="sendplan"
              style={{ alignSelf: "flex-start", marginTop: "auto" }}
            >
              Get this as a free plan{" "}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
