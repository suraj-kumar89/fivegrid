export default function Header() {
  return (
    <header id="hdr">
      <nav className="nav" aria-label="Main">
        <a className="logo" href="#top" aria-label="Fivegrids Technologies home">
          <img src="logo-light.png" alt="Fivegrids Technologies" width="844" height="254" />
        </a>
        <div className="links">
          <a href="#difference">Why us</a>
          <a href="#services">Services</a>
          <a href="#work">Capabilities</a>
          <a href="#pricing">Engagement</a>
          <a href="#faq">FAQ</a>
        </div>
        <a className="btn solid" href="#contact">
          Free project plan
        </a>
      </nav>
    </header>
  );
}
