import TalkToTeamButton from "@/components/contact/talk-to-team-button";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="section-wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            A supportive place to begin
          </p>
          <h1>
            Recovery can
            <br />
            <span>start here.</span>
          </h1>
          <p className="hero-intro">
            Finding help for substance use can feel overwhelming. Arati Rehab
            Centre offers residential care, outpatient care, and counselling to
            help you explore a way forward.
          </p>
          <div className="hero-actions">
            <TalkToTeamButton className="button button-primary">
              Talk to our team <span aria-hidden="true">↗</span>
            </TalkToTeamButton>
            <a className="text-link" href="#support">
              Explore our support
            </a>
          </div>
          <div className="hero-note">
            <span className="note-icon" aria-hidden="true">
              ✳
            </span>
            <p>You don&apos;t have to have all the answers before reaching out.</p>
          </div>
        </div>

        <div
          className="hero-art"
          role="img"
          aria-label="A calm, welcoming abstract illustration"
        >
          <div className="art-sun" />
          <div className="art-orbit art-orbit-one" />
          <div className="art-orbit art-orbit-two" />
          <div className="art-hill art-hill-back" />
          <div className="art-hill art-hill-front" />
          <div className="art-caption">
            <span className="caption-line" />
            <span>A step forward, at your pace</span>
          </div>
          <span className="art-spark art-spark-one" aria-hidden="true">
            ✳
          </span>
          <span className="art-spark art-spark-two" aria-hidden="true">
            ·
          </span>
        </div>
      </div>
    </section>
  );
}
