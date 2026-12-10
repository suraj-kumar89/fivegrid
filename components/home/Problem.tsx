export default function Problem() {
  return (
    <section className="band" id="problem">
      <div className="wrap">
        <div className="state">
          <span className="label rv">The problem</span>
          <p id="state">
            <span className="w">Most</span> <span className="w">business</span> <span className="w">websites</span>{" "}
            <span className="w">look</span> <span className="w">fine</span> <span className="w">and</span>{" "}
            <span className="w">still</span> <span className="w">lose</span> <span className="w">money.</span>{" "}
            <span className="w">They</span> <span className="w">load</span> <span className="w">slowly,</span>{" "}
            <span className="w">nobody</span> <span className="w">can</span> <span className="w">see</span>{" "}
            <span className="w">what</span> <span className="w">they</span> <span className="w">earn,</span>{" "}
            <span className="w">and</span> <span className="w">the</span> <span className="w">people</span>{" "}
            <span className="w">who</span> <span className="w">built</span> <span className="w">them</span>{" "}
            <span className="w">have</span> <span className="w">already</span> <span className="w">moved</span>{" "}
            <span className="w">on.</span>
          </p>
        </div>
        <div className="pains" id="pains">
          <div className="pain rv">
            <small>(01) The usual story</small>
            <h3>Built to look good, not to sell</h3>
            <div className="fix">
              <b>What we do instead</b>
              <p>
                We plan every page around one action, a call, a form or a purchase, and remove everything that gets in
                its way.
              </p>
            </div>
          </div>
          <div className="pain rv">
            <small>(02) The usual story</small>
            <h3>Launched without tracking</h3>
            <div className="fix">
              <b>What we do instead</b>
              <p>
                Analytics, Meta and Google Ads conversion tracking are set up and tested before launch, so you see
                exactly what the site earns.
              </p>
            </div>
          </div>
          <div className="pain rv">
            <small>(03) The usual story</small>
            <h3>Locked in, then left alone</h3>
            <div className="fix">
              <b>What we do instead</b>
              <p>
                Everything sits in your name, fully documented, and we stay on after launch to fix, measure and improve.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
