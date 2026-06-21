export interface Step {
  number: string;
  title: string;
  body: string;
}

export interface PlanDocument {
  title: string;
  body: string;
}

export interface Quote {
  text: string;
  author: string;
}

export interface VideoSection {
  eyebrow: string;
  heading: string;
  placeholder: string;
  youtubeUrl: string | null;
}

export const howItWorks = {
  eyebrow: "How it works",
  heading: "Three steps. Attorney guided and approved. Done at your pace and when it suits you.",
  steps: [
    {
      number: "01",
      title: "Build your plan online",
      body: "Answer guided questions to create your estate plan on your time.",
    },
    {
      number: "02",
      title: "Expert attorney oversight",
      body: "Get legal guidance directly from your attorney when you need it. Real answers, real expertise, real life experience.",
    },
    {
      number: "03",
      title: "Confidence in your final plan",
      body: "Every plan is professionally reviewed and signed off by your attorney before your sign it into effect.",
    },
  ] satisfies Step[],
};

export const whatYouGet = {
  eyebrow: "What you get",
  heading: "Your complete estate plan includes five documents",
  documents: [
    {
      title: "Revocable living trust",
      body: "Keeps your assets out of court (probate) and transfers them directly and privately to your family.",
    },
    {
      title: "Pour-over will",
      body: "Captures any assets not in the trust and directs them to the beneficiaries you nominate.",
    },
    {
      title: "Guardianship designation",
      body: "Names who raises your children if you cannot.",
    },
    {
      title: "Durable power of attorney",
      body: "Designates who manages your finances if you are incapacitated.",
    },
    {
      title: "Healthcare directive",
      body: "Documents your final medical wishes if you're unable to communicate them so your family does not have to guess.",
    },
  ] satisfies PlanDocument[],
};

export const attorneyVideo: VideoSection = {
  eyebrow: "Meet your attorney",
  heading: "Expert advise at every step from <EPA Name>",
  placeholder: "+ Add video from attorney",
  youtubeUrl: null,
};

export const brand = {
  name: "DeNovo",
  startCtaDefault: "Start my estate plan",
  bookCta: "Book a free consultation",
  bookCtaAlt: "Book a free consultation instead",
  // Conversion destinations. Replace with the real intake-flow URL and the
  // booking/scheduler URL (e.g. Calendly). Edit here once — used by every CTA.
  startPlanUrl: "#start",
  bookConsultationUrl: "#consultation",
};
