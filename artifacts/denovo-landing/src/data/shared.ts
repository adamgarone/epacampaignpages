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
      body: "Answer guided questions at your pace — nights, nap times, weekends. No office visits required.",
    },
    {
      number: "02",
      title: "Message your attorney",
      body: "Get legal guidance directly from your attorney through our secure messaging system. Real answers, not automated responses.",
    },
    {
      number: "03",
      title: "Receive your final plan",
      body: "Every plan is professionally reviewed and signed off by your attorney before it is complete.",
    },
  ] satisfies Step[],
};

export const whatYouGet = {
  eyebrow: "What you get",
  heading: "Your complete estate plan includes five documents",
  documents: [
    {
      title: "Revocable living trust",
      body: "Keeps your assets out of probate and transfers them directly to your family.",
    },
    {
      title: "Pour-over will",
      body: "Captures any assets not in the trust and directs them correctly.",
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
      body: "Documents your medical wishes so your family does not have to guess.",
    },
  ] satisfies PlanDocument[],
};

export const attorneyQuote: Quote = {
  text: "As a father and an estate planning attorney I know the importance of having a plan to protect my kids future. I've seen the turmoil created when there's no plan in place - the cost, the time, the anguish when courts are making decisions for a family they don't know.",
  author: "Christine N, Esq. — Estate Planning Attorney",
};

export const attorneyVideo: VideoSection = {
  eyebrow: "Meet your attorney",
  heading:
    "Every plan is personally reviewed by <EPA Name>, a licensed estate planning attorney in <State>",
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
