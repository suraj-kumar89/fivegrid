export default function Hero() {
  return (
    <section className="hero">
      <canvas id="gl" aria-hidden="true" />
      <div className="meta rv" aria-hidden="true">
        <span>
          <b>28.54° N</b> 77.39° E
        </span>
        <span>Noida, India</span>
        <span id="clock">IST</span>
      </div>
      <div className="wrap">
        <h1 className="rv">
          <span className="silver">
            Websites and apps <b>engineered to grow revenue.</b>
          </span>
        </h1>
        <div className="hrow rv">
          <div>
            <p className="lead">
              Most agencies stop at design. We are growth people who build software, so every website, app and
              automation we ship is made to load fast, rank, track and turn visitors into customers.
            </p>
            <div className="trust">
              <span>
                <svg viewBox="0 0 24 24">
                  <path d="M5 12l5 5L20 7" />
                </svg>
                Fixed price before we start
              </span>
              <span>
                <svg viewBox="0 0 24 24">
                  <path d="M5 12l5 5L20 7" />
                </svg>
                Working demo every week
              </span>
              <span>
                <svg viewBox="0 0 24 24">
                  <path d="M5 12l5 5L20 7" />
                </svg>
                You own the code
              </span>
            </div>
          </div>
          <div className="acts">
            <a className="btn solid" href="#contact">
              Get a free project plan{" "}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a className="btn line" href="#difference">
              Why Fivegrids
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
