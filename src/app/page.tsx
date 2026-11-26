const services = [
  {
    number: "01",
    title: "Residential care",
    description:
      "A structured setting for people who need focused, day-to-day support as they work toward recovery.",
    label: "A place to focus",
  },
  {
    number: "02",
    title: "Outpatient care",
    description:
      "Support for people who can continue living at home while attending planned care and counselling.",
    label: "Support that fits daily life",
  },
  {
    number: "03",
    title: "Counselling",
    description:
      "A respectful space to talk through challenges, understand next steps, and involve family when appropriate.",
    label: "One conversation at a time",
  },
];

const steps = [
  {
    number: "01",
    title: "Reach out",
    description:
      "Tell us what kind of support you are looking for. You do not need to have everything figured out.",
  },
  {
    number: "02",
    title: "Talk it through",
    description:
      "We listen, understand the situation, and explain which options may be appropriate.",
  },
  {
    number: "03",
    title: "Plan the next step",
    description:
      "If our services are a fit, we can discuss a practical way forward together.",
  },
];

export default function Home() {
  return (
    <>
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

        <a className="header-link" href="#contact">
          Talk to our team <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main id="home">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Support for individuals and families
            </p>
            <h1>
              Recovery can
              <br />
              <span>start here.</span>
            </h1>
            <p className="hero-intro">
              Finding help for substance use can feel overwhelming. Arati Rehab
              Centre offers residential care, outpatient care, and counselling
              to help you explore a way forward.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#support">
                Explore our support <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="#families">
                I&apos;m here for someone else
              </a>
            </div>
            <div className="hero-note">
              <span className="note-icon" aria-hidden="true">
                ✳
              </span>
              <p>
                You don&apos;t have to have all the answers before reaching out.
              </p>
            </div>
          </div>

          <div className="hero-art" aria-label="A calm, welcoming abstract illustration">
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
        </section>

        <section className="trust-strip" aria-label="Areas served">
          <div className="section-wrap trust-inner">
            <p>Here for people and families across</p>
            <ul>
              <li>Odisha</li>
              <li>Jharkhand</li>
              <li>Chhattisgarh</li>
            </ul>
          </div>
        </section>

        <section className="support-section section-wrap" id="support">
          <div className="section-heading">
            <div>
              <p className="eyebrow">How we can help</p>
              <h2>Support for different stages of the journey.</h2>
            </div>
            <p className="section-intro">
              Every person&apos;s needs are different. We can talk through the
              options and help you understand what a next step could look like.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="card-topline">
                  <span className="card-number">{service.number}</span>
                  <span className="card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <p className="card-label">{service.label}</p>
                <h3>{service.title}</h3>
                <p className="card-description">{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="approach-section" id="approach">
          <div className="section-wrap approach-layout">
            <div className="approach-heading">
              <p className="eyebrow eyebrow-light">A simple first step</p>
              <h2>
                You bring the questions.
                <br />
                We&apos;ll listen.
              </h2>
              <p>
                Asking for help can be difficult. We aim to make the first
                conversation clear, respectful, and free from judgement.
              </p>
              <a className="button button-light" href="#contact">
                Start a conversation <span aria-hidden="true">↗</span>
              </a>
            </div>

            <ol className="steps-list">
              {steps.map((step) => (
                <li className="step-item" key={step.number}>
                  <span className="step-number">{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="family-section section-wrap" id="families">
          <div className="family-mark" aria-hidden="true">
            <span />
            <span />
          </div>
          <div className="family-copy">
            <p className="eyebrow">For parents, friends, and family</p>
            <h2>You can ask for guidance, too.</h2>
            <p>
              Supporting someone who is experiencing substance-use challenges
              can be hard on the whole family. You can speak with us about your
              concerns and learn what support may be available.
            </p>
            <a className="text-link text-link-dark" href="#contact">
              Take the first step <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="family-quote">
            <span aria-hidden="true">&ldquo;</span>
            <p>
              You deserve a conversation where your concerns are heard with
              care.
            </p>
            <span className="quote-rule" />
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div>
              <p className="eyebrow eyebrow-light">Whenever you feel ready</p>
              <h2>A conversation is a good place to begin.</h2>
            </div>
            <div className="contact-copy">
              <p>
                Contact and callback options will be added here once the
                centre&apos;s public contact details are confirmed.
              </p>
              <span className="contact-status">
                Contact details to be confirmed
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <a className="brand brand-footer" href="#home">
            <span className="brand-mark" aria-hidden="true">
              a
            </span>
            <span className="brand-name">
              <strong>arati</strong>
              <span>REHAB CENTRE</span>
            </span>
          </a>
          <p>
            Residential care, outpatient care, and counselling for individuals
            and families.
          </p>
          <span className="footer-region">
            Odisha · Jharkhand · Chhattisgarh
          </span>
        </div>
      </footer>
    </>
  );
}
