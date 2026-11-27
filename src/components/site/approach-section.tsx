import TalkToTeamButton from "@/components/contact/talk-to-team-button";
import type { JourneyStep } from "@/content/home";

type ApproachSectionProps = {
  steps: JourneyStep[];
};

export default function ApproachSection({ steps }: ApproachSectionProps) {
  return (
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
          <TalkToTeamButton className="button button-light">
            Start a conversation <span aria-hidden="true">↗</span>
          </TalkToTeamButton>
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
  );
}
