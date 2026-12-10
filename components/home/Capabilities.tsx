export default function Capabilities() {
  return (
    <section className="band" id="work" style={{ paddingTop: "0" }}>
      <div className="wrap">
        <div className="sh">
          <div className="rv">
            <span className="label">Capabilities</span>
            <h2>
              <span className="silver">Shown working,</span>
              <br />
              <span className="muted">not described.</span>
            </h2>
          </div>
          <p className="lead rv">
            A look at the kind of systems we build. Each one below is running live on this page.
          </p>
        </div>
        <div className="demos">
          <article className="panel w12 rv">
            <span className="label">AI automation</span>
            <h3>From enquiry to payment, with no one copying data</h3>
            <p>
              Leads, quotes, invoices and reminders move between your tools on their own, with a full log of every step.
            </p>
            <div className="stage">
              <div className="wf" id="wf">
                <div className="rail" />
                <div className="run" id="run" />
              </div>
              <div className="log" id="log" />
            </div>
          </article>
          <article className="panel w5 rv">
            <span className="label">AI agents</span>
            <h3>An agent that knows your business</h3>
            <p>Trained on your catalogue, prices and policies. Live on WhatsApp and your website.</p>
            <div className="stage">
              <div className="chathead">
                <i />
                <div>
                  <b>Store assistant</b>Replies in seconds
                </div>
              </div>
              <div className="chat" id="chat" />
            </div>
          </article>
          <article className="panel w7 rv">
            <span className="label">Web engineering</span>
            <h3>Code that becomes a fast, beautiful site</h3>
            <p>Custom Next.js, headless Shopify and React builds, engineered for speed, search and sales.</p>
            <div className="stage">
              <div className="bar">
                <i />
                <i />
                <i />
                <span>yourbrand.com</span>
              </div>
              <div className="split">
                <div className="code" id="code" />
                <div className="site" id="site">
                  <div className="nv">
                    <i />
                    <u>
                      <i />
                      <i />
                      <i />
                    </u>
                  </div>
                  <div className="h1" />
                  <div className="h2" />
                  <div className="tx" />
                  <div className="cta" />
                  <div className="gr">
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>
            </div>
          </article>
          <article className="panel w7 rv">
            <span className="label">Custom software</span>
            <h3>Internal tools your team opens every morning</h3>
            <p>
              CRMs, admin panels and dashboards built around how you work, connected to every tool you already pay for.
            </p>
            <div className="stage" style={{ padding: "22px" }}>
              <div id="dash" />
            </div>
          </article>
          <article className="panel w5 rv">
            <span className="label">Mobile apps</span>
            <h3>Apps that earn a place on the home screen</h3>
            <p>iOS and Android, from first prototype to App Store release.</p>
            <div className="stage pw">
              <div className="phone">
                <div className="isl" />
                <div className="hd">
                  <span>Order 4821</span>
                  <span id="eta">32 min</span>
                </div>
                <div className="st" id="pst">
                  Confirmed
                </div>
                <div className="pbar" id="pb">
                  <i id="pbar" />
                </div>
                <div className="stp">
                  <i />
                  Order confirmed
                </div>
                <div className="stp">
                  <i />
                  Being prepared
                </div>
                <div className="stp">
                  <i />
                  Out for delivery
                </div>
                <div className="stp">
                  <i />
                  Delivered
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
