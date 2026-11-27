import type { SupportService } from "@/content/home";
import type { ReactNode } from "react";

type SupportSectionProps = {
  services: SupportService[];
};

const serviceIcons: Record<SupportService["icon"], ReactNode> = {
  home: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m3.5 10 8.5-7 8.5 7v10.5h-6v-6h-5v6h-6z" />
      <path d="M8 7.3v-.8" />
    </svg>
  ),
  care: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M8 3.5v3M16 3.5v3M3.5 9.5h17M8 14h3M8 17h7" />
    </svg>
  ),
  conversation: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6.5a7.5 7.5 0 1 1 17-3Z" />
      <path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01" />
    </svg>
  ),
};

export default function SupportSection({ services }: SupportSectionProps) {
  return (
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
          <article
            className={`service-card service-card-${service.icon}`}
            key={service.number}
          >
            <div className="card-topline">
              <span className="card-number">{service.number}</span>
              <span className="service-icon">
                {serviceIcons[service.icon]}
              </span>
            </div>
            <p className="card-label">{service.label}</p>
            <h3>{service.title}</h3>
            <p className="card-description">{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
