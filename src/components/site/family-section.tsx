import TalkToTeamButton from "@/components/contact/talk-to-team-button";

export default function FamilySection() {
  return (
    <section className="family-section section-wrap" id="families">
      <div className="family-mark" aria-hidden="true">
        <span />
        <span />
      </div>
      <div className="family-copy">
        <p className="eyebrow">For parents, friends, and family</p>
        <h2>You can ask for guidance, too.</h2>
        <p>
          Supporting someone who is experiencing substance-use challenges can
          be hard on the whole family. You can speak with us about your concerns
          and learn what support may be available.
        </p>
        <TalkToTeamButton className="text-link text-link-dark">
          Take the first step <span aria-hidden="true">↗</span>
        </TalkToTeamButton>
      </div>
      <div className="family-quote">
        <span aria-hidden="true">&ldquo;</span>
        <p>You deserve a conversation where your concerns are heard with care.</p>
        <span className="quote-rule" />
      </div>
    </section>
  );
}
