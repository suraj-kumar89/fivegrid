export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="cols">
          <div>
            <a className="logo" href="#top" aria-label="Fivegrids Technologies home">
              <img src="logo-light.png" alt="Fivegrids Technologies" width="844" height="254" />
            </a>
            <p style={{ marginTop: "22px", maxWidth: "34ch" }}>
              Websites, mobile apps, AI automation and custom software for ambitious businesses.
            </p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li>
                <a href="#services">AI automation</a>
              </li>
              <li>
                <a href="#services">AI agents</a>
              </li>
              <li>
                <a href="#services">Web engineering</a>
              </li>
              <li>
                <a href="#services">Mobile apps</a>
              </li>
              <li>
                <a href="#services">Custom software</a>
              </li>
              <li>
                <a href="#services">Product design</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li>
                <a href="#difference">Why Fivegrids</a>
              </li>
              <li>
                <a href="#pricing">Engagement</a>
              </li>
              <li>
                <a href="#process">Process</a>
              </li>
              <li>
                <a href="#planner">Planner</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Office</h4>
            <ul>
              <li>Noida, Delhi NCR</li>
              <li>India</li>
            </ul>
          </div>
        </div>
        <div className="giant" aria-hidden="true">
          Fivegrids
        </div>
        <div className="legal">
          <span>
            © <span id="yr">2026</span> Fivegrids Technologies
          </span>
          <span>fivegrids.tech</span>
        </div>
      </div>
    </footer>
  );
}
