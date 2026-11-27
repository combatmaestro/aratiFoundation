export type SupportService = {
  number: string;
  title: string;
  description: string;
  label: string;
  icon: "home" | "care" | "conversation";
};

export type JourneyStep = {
  number: string;
  title: string;
  description: string;
};

export const services: SupportService[] = [
  {
    number: "01",
    title: "Residential care",
    description:
      "A structured setting for people who need focused, day-to-day support as they work toward recovery.",
    label: "A place to focus",
    icon: "home",
  },
  {
    number: "02",
    title: "Outpatient care",
    description:
      "Support for people who can continue living at home while attending planned care and counselling.",
    label: "Support that fits daily life",
    icon: "care",
  },
  {
    number: "03",
    title: "Counselling",
    description:
      "A respectful space to talk through challenges, understand next steps, and involve family when appropriate.",
    label: "One conversation at a time",
    icon: "conversation",
  },
];

export const journeySteps: JourneyStep[] = [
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
