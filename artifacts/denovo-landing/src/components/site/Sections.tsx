import { useState } from "react";
import { ChevronDown, FileText, MessageSquare, Play } from "lucide-react";
import type { HeroContent, WhyContent, FaqContent, FinalCta } from "@/data/intents";
import {
  howItWorks,
  whatYouGet,
  attorneyQuote,
  attorneyVideo,
} from "@/data/shared";
import { CtaButtons } from "./CtaButtons";

function Eyebrow({ children, tone = "gold" }: { children: string; tone?: "gold" | "navy" }) {
  return (
    <p
      className={`mb-4 text-xs font-semibold uppercase tracking-[0.18em] ${
        tone === "gold" ? "text-[hsl(var(--gold))]" : "text-[hsl(var(--gold-deep))]"
      }`}
    >
      {children}
    </p>
  );
}

export function Hero({ eyebrow, hero }: { eyebrow: string; hero: HeroContent }) {
  return (
    <section id="start" className="bg-[hsl(var(--navy))] text-white">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-[hsl(var(--gold))]">
          {eyebrow}
        </p>
        <h1 className="font-display max-w-4xl text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
          {hero.headline}
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
          {hero.subhead}
        </p>

        <ul className="mt-9 flex flex-wrap gap-x-8 gap-y-3">
          {hero.checklist.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm text-white/85">
              <svg
                className="h-4 w-4 flex-none text-[hsl(var(--gold))]"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 10.5l3.5 3.5L16 5.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {item}
            </li>
          ))}
        </ul>

        <CtaButtons
          className="mt-11"
          primaryLabel={hero.primaryCta}
          secondaryLabel={hero.secondaryCta}
          variant="hero"
        />
      </div>
    </section>
  );
}

export function WhyThisMatters({ why }: { why: WhyContent }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-4xl px-6 py-20 md:px-10 md:py-24">
        <Eyebrow tone="navy">{why.eyebrow}</Eyebrow>
        <h2 className="font-display text-3xl font-bold leading-tight text-[hsl(var(--navy))] md:text-4xl">
          {why.heading}
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
          {why.body}
        </p>
      </div>
    </section>
  );
}

export function AttorneyQuote() {
  return (
    <section className="bg-[hsl(var(--navy))] text-white">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-6 py-16 md:flex-row md:px-10 md:py-20">
        <div
          className="flex h-32 w-32 flex-none items-center justify-center rounded-full border-2 border-dashed border-[hsl(var(--gold)/0.6)] text-center text-xs font-medium uppercase tracking-wide text-[hsl(var(--gold))]"
          aria-hidden="true"
        >
          + Add Photo
        </div>
        <figure>
          <blockquote className="text-xl font-medium italic leading-relaxed text-white/90 md:text-2xl">
            &ldquo;{attorneyQuote.text}&rdquo;
          </blockquote>
          <figcaption className="mt-5 text-sm font-semibold uppercase tracking-wide text-[hsl(var(--gold))]">
            {attorneyQuote.author}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function AttorneyVideo() {
  const { youtubeUrl } = attorneyVideo;
  return (
    <section className="bg-[hsl(var(--cream))]">
      <div className="mx-auto max-w-5xl px-6 py-20 md:px-10 md:py-24">
        <Eyebrow tone="navy">{attorneyVideo.eyebrow}</Eyebrow>
        <h2 className="font-display max-w-3xl text-3xl font-bold leading-tight text-[hsl(var(--navy))] md:text-4xl">
          {attorneyVideo.heading}
        </h2>
        <div className="mt-10 overflow-hidden rounded-xl">
          {youtubeUrl ? (
            <div className="aspect-video w-full">
              <iframe
                className="h-full w-full"
                src={youtubeUrl}
                title="Attorney introduction video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="flex aspect-video w-full flex-col items-center justify-center gap-4 bg-[hsl(var(--navy))]">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[hsl(var(--gold))]">
                <Play className="h-7 w-7 translate-x-0.5 fill-[hsl(var(--navy-deep))] text-[hsl(var(--navy-deep))]" />
              </span>
              <span className="text-sm font-medium uppercase tracking-wide text-white/55">
                {attorneyVideo.placeholder}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="bg-[hsl(var(--cream))]">
      <div className="mx-auto max-w-7xl px-6 pb-24 md:px-10">
        <Eyebrow tone="navy">{howItWorks.eyebrow}</Eyebrow>
        <h2 className="font-display text-3xl font-bold leading-tight text-[hsl(var(--navy))] md:text-4xl">
          {howItWorks.heading}
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {howItWorks.steps.map((step) => (
            <div
              key={step.number}
              className="rounded-lg border-t-4 border-[hsl(var(--gold))] bg-white p-8 shadow-sm"
            >
              <span className="font-display block text-4xl font-extrabold text-[hsl(var(--gold))]">
                {step.number}
              </span>
              <h3 className="mt-4 text-lg font-bold text-[hsl(var(--navy))]">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhatYouGet() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
        <Eyebrow tone="navy">{whatYouGet.eyebrow}</Eyebrow>
        <h2 className="font-display text-3xl font-bold leading-tight text-[hsl(var(--navy))] md:text-4xl">
          {whatYouGet.heading}
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whatYouGet.documents.map((doc) => (
            <div
              key={doc.title}
              className="flex gap-4 rounded-lg border-l-4 border-[hsl(var(--gold))] bg-[hsl(var(--cream))] p-6"
            >
              <FileText className="h-6 w-6 flex-none text-[hsl(var(--muted-foreground))]" aria-hidden="true" />
              <div>
                <h3 className="text-base font-bold text-[hsl(var(--navy))]">{doc.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                  {doc.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq({ faq }: { faq: FaqContent }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-4xl px-6 py-20 md:px-10 md:py-24">
        <Eyebrow tone="navy">{faq.eyebrow}</Eyebrow>
        <h2 className="font-display text-3xl font-bold leading-tight text-[hsl(var(--navy))] md:text-4xl">
          {faq.heading}
        </h2>
        <div className="mt-10 divide-y divide-[hsl(var(--border))]">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  data-testid={`faq-toggle-${i}`}
                  id={`faq-trigger-${i}`}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-bold text-[hsl(var(--navy))] md:text-lg">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 flex-none text-[hsl(var(--gold))] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${i}`}
                  hidden={!isOpen}
                  className={`grid transition-all duration-200 ${
                    isOpen ? "grid-rows-[1fr] pb-6 opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-base leading-relaxed text-[hsl(var(--muted-foreground))]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FinalCtaSection({ cta }: { cta: FinalCta }) {
  return (
    <section id="consultation" className="bg-[hsl(var(--navy))] text-white">
      <div className="mx-auto max-w-3xl px-6 py-20 text-center md:px-10 md:py-24">
        <h2 className="font-display text-3xl font-extrabold leading-tight md:text-5xl">
          {cta.heading}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base text-white/70 md:text-lg">
          {cta.subhead}
        </p>
        <CtaButtons
          className="mt-10 justify-center"
          primaryLabel={cta.primaryCta}
          secondaryLabel={cta.secondaryCta}
          variant="final"
        />
        <p className="mt-8 flex items-center justify-center gap-2 text-xs uppercase tracking-wide text-white/45">
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          No obligation. Talk to a licensed attorney before you start.
        </p>
      </div>
    </section>
  );
}
