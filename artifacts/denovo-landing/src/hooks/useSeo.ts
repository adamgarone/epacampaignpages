import { useEffect } from "react";
import type { FaqItem } from "@/data/intents";

interface SeoOptions {
  title: string;
  description: string;
  canonicalPath: string;
  faqItems?: FaqItem[];
}

function setMeta(selector: string, attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

const STRUCTURED_DATA_ID = "denovo-structured-data";

export function useSeo({ title, description, canonicalPath, faqItems }: SeoOptions) {
  useEffect(() => {
    document.title = title;

    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);
    setMeta('meta[property="og:type"]', "property", "og:type", "website");
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMeta('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");

    const origin = window.location.origin;
    const href = `${origin}${canonicalPath}`;
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", href);
    setMeta('meta[property="og:url"]', "property", "og:url", href);

    const existing = document.getElementById(STRUCTURED_DATA_ID);
    if (existing) existing.remove();

    const graph: Record<string, unknown>[] = [
      {
        "@type": "WebPage",
        name: title,
        description,
        url: href,
      },
    ];

    if (faqItems && faqItems.length > 0) {
      graph.push({
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      });
    }

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = STRUCTURED_DATA_ID;
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": graph,
    });
    document.head.appendChild(script);

    return () => {
      const node = document.getElementById(STRUCTURED_DATA_ID);
      if (node) node.remove();
    };
  }, [title, description, canonicalPath, faqItems]);
}
