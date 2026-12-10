export default function Process() {
  return (
    <section className="band" id="process" style={{ paddingTop: "0" }}>
      <div className="wrap">
        <div className="sh">
          <div className="rv">
            <span className="label">Process</span>
            <h2>
              <span className="silver">First call to live.</span>
              <br />
              <span className="muted">No surprises.</span>
            </h2>
          </div>
          <p className="lead rv">
            A written plan, a fixed quote and a working demo every week. You always know what is done and what comes
            next.
          </p>
        </div>
        <div className="proc rv" id="proc">
          <div className="fill" id="fill" />
          <div className="ps">
            <small>Week 1</small>
            <h3>Discover</h3>
            <p>We study your business, customers and competitors, and define exactly what to build.</p>
          </div>
          <div className="ps">
            <small>Days 3 to 5</small>
            <h3>Plan and design</h3>
            <p>A written scope, clickable designs and a fixed quote. Nothing moves until you approve.</p>
          </div>
          <div className="ps">
            <small>Weeks 2 to 12</small>
            <h3>Build</h3>
            <p>Weekly sprints with a working demo at the end of every single week.</p>
          </div>
          <div className="ps">
            <small>Launch week</small>
            <h3>Test and launch</h3>
            <p>Testing on real data, speed checks, team training and a calm, planned release.</p>
          </div>
          <div className="ps">
            <small>Ongoing</small>
            <h3>Grow</h3>
            <p>We measure, fix fast and keep shipping what your customers ask for.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
