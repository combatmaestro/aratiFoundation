import TalkToTeamButton from "@/components/contact/talk-to-team-button";

export default function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-wrap contact-inner">
        <div>
          <p className="eyebrow eyebrow-light">Whenever you feel ready</p>
          <h2>A conversation is a good place to begin.</h2>
        </div>
        <div className="contact-copy">
          <p>
            When you&apos;re ready, you can ask our team to call you back.
          </p>
          <TalkToTeamButton className="button button-light">
            Request a callback <span aria-hidden="true">↗</span>
          </TalkToTeamButton>
        </div>
      </div>
    </section>
  );
}
