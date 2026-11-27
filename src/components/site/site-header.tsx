import TalkToTeamButton from "@/components/contact/talk-to-team-button";

export default function SiteHeader() {
  return (
    <>
      {/* <div className="utility-bar">
        <div className="utility-inner section-wrap">
          <p>Support for individuals and families</p>
          <p className="utility-regions">
            Odisha <span>·</span> Jharkhand <span>·</span> Chhattisgarh
          </p>
          <a className="utility-link" href="#contact">
            Get support <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div> */}

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Arati Rehab Centre home">
          <span className="brand-mark" aria-hidden="true">
            a
          </span>
          <span className="brand-name">
            <strong>arati</strong>
            <span>REHAB CENTRE</span>
          </span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <a href="#support">Our support</a>
          <a href="#approach">What to expect</a>
          <a href="#families">For families</a>
        </nav>

        <TalkToTeamButton className="utility-link">
          Talk to our team <span aria-hidden="true">↗</span>
        </TalkToTeamButton>
      </header>
    </>
  );
}
