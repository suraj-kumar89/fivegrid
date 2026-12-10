export default function ThanksOverlay() {
  return (
    <div className="thanks" id="thanks" hidden tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="ty-name">
      <div className="tybox">
        <div className="tick" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
        <span className="label">Request received</span>
        <h2 id="ty-name">Thank you.</h2>
        <p className="lead">
          Your request for a free project plan is with our team. We will call you within one working day, and your
          written plan follows within 48 hours.
        </p>
        <button className="btn solid" type="button" id="tyclose">
          Back to the site{" "}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
