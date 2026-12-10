export default function Contact() {
  return (
    <section className="band cta" id="contact">
      <div className="wrap grid">
        <div className="rv">
          <span className="label">Free project plan</span>
          <h2>
            <span className="silver">Get your plan in 48 hours.</span>
          </h2>
          <p className="lead">
            Tell us what you want to build. You get a written plan, a timeline and a fixed quote, free and with no
            obligation. We take on a limited number of projects at a time, so every build gets senior attention.
          </p>
          <div className="next">
            <div>
              <small className="si">
                <svg
                  className="li"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M13 2a9 9 0 0 1 9 9" /> <path d="M13 6a5 5 0 0 1 5 5" />{" "}
                  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                </svg>
              </small>
              <div>
                <b>We call you within one working day</b>
                <p>A 20 minute call to understand your business, goals and deadline.</p>
              </div>
            </div>
            <div>
              <small className="si">
                <svg
                  className="li"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />{" "}
                  <path d="M14 2v5a1 1 0 0 0 1 1h5" /> <path d="M10 9H8" /> <path d="M16 13H8" /> <path d="M16 17H8" />
                </svg>
              </small>
              <div>
                <b>You get a written plan in 48 hours</b>
                <p>Pages or screens, features, integrations and a week by week timeline.</p>
              </div>
            </div>
            <div>
              <small className="si">
                <svg
                  className="li"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />{" "}
                  <path d="M8 8h8" /> <path d="M8 12h8" /> <path d="m13 17-5-1h1a4 4 0 0 0 0-8" />
                </svg>
              </small>
              <div>
                <b>You get a fixed quote</b>
                <p>One clear price. You decide in your own time, with no pressure.</p>
              </div>
            </div>
          </div>
          <div className="addr">
            <div>
              <small>Office</small>Noida, Delhi NCR, India
            </div>
            <div>
              <small>Working with</small>Businesses across India and abroad
            </div>
          </div>
        </div>
        <form className="form rv" id="f" noValidate>
          <div className="row">
            <label htmlFor="fn">
              Name *<input id="fn" name="name" autoComplete="name" maxLength={120} required />
            </label>
            <label htmlFor="fc">
              Company
              <input id="fc" name="company" autoComplete="organization" maxLength={160} />
            </label>
          </div>
          <div className="row">
            <label htmlFor="fp">
              Phone or WhatsApp *
              <input
                id="fp"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={30}
                placeholder="+91"
                required
              />
            </label>
            <label htmlFor="fb">
              Budget
              <select id="fb" name="budget">
                <option>Not decided yet</option>
                <option>₹2 to 5 lakh</option>
                <option>₹5 to 10 lakh</option>
                <option>₹10 to 25 lakh</option>
                <option>Above ₹25 lakh</option>
              </select>
            </label>
          </div>
          <label htmlFor="fm">
            What do you want to build? *
            <textarea
              id="fm"
              name="msg"
              maxLength={3000}
              required
              placeholder="A new website for our clinic, with online booking and WhatsApp alerts"
            />
          </label>
          <div className="hp" aria-hidden="true">
            <label htmlFor="fw">
              Website
              <input id="fw" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <p className="err" id="ferr" aria-live="polite" />
          <button className="btn solid" type="submit" id="fsend">
            Get my free plan{" "}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
          <p style={{ fontSize: "13px", color: "var(--low)", fontWeight: "300" }}>
            No spam and no sales pressure. Your details are only used to prepare your plan.
          </p>
        </form>
      </div>
    </section>
  );
}
