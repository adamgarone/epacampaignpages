import { IntentNav } from "@/components/site/IntentNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import {
  Hero,
  WhyThisMatters,
  AttorneyQuote,
  AttorneyVideo,
  HowItWorks,
  WhatYouGet,
  Faq,
  FinalCtaSection,
} from "@/components/site/Sections";
import { useSeo } from "@/hooks/useSeo";
import type { IntentPage } from "@/data/intents";

export function LandingPage({ intent }: { intent: IntentPage }) {
  useSeo({
    title: intent.seoTitle,
    description: intent.seoDescription,
    canonicalPath: intent.path,
    faqItems: intent.faq?.items,
  });

  return (
    <div className="flex min-h-screen flex-col">
      <IntentNav />
      <main className="flex-1">
        <Hero eyebrow={intent.eyebrow} hero={intent.hero} />
        {intent.why && <WhyThisMatters why={intent.why} />}
        <AttorneyQuote />
        <AttorneyVideo />
        <HowItWorks />
        <WhatYouGet />
        {intent.faq && <Faq faq={intent.faq} />}
        <FinalCtaSection cta={intent.finalCta} />
      </main>
      <SiteFooter />
    </div>
  );
}
