"use client";

import { useEffect, useMemo } from "react";
import { useTina } from "tinacms/dist/react";
import Landing from "@/components/Landing";
import { landingContent, type LandingContent, type Section } from "@/config/landing-content";
import { previewValues, type previewQuery } from "@/lib/tina-preview";

const anchors: Partial<Record<Section, string>> = {
  howItWorks: "how-it-works",
  whyUs: "why-us",
  fares: "fares",
  coverage: "coverage",
  safety: "safety",
  faq: "faq",
  leadForm: "book",
  footer: "site-footer",
};

export default function Preview({ section, request }: {
  section: Section;
  request: ReturnType<typeof previewQuery>;
}) {
  const original = landingContent[section];
  const initial = useMemo(() => ({
    site: { ...original, __typename: request.typename },
  }), [original, request.typename]);
  const { data } = useTina({
    query: request.query,
    variables: request.variables,
    data: initial,
  });

  useEffect(() => {
    const anchor = anchors[section];
    const target = section === "footer" ? document.querySelector("footer") : anchor && document.getElementById(anchor);
    if (target) target.scrollIntoView({ behavior: "instant" });
  }, [section]);

  const content = {
    ...landingContent,
    [section]: previewValues(original, data?.site),
  } as LandingContent;

  return <Landing content={content} preview />;
}
