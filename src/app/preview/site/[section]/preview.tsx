"use client";

import { useEffect, useMemo } from "react";
import { useTina } from "tinacms/dist/react";
import Landing from "@/components/Landing";
import { landingContent, type LandingContent, type Section } from "@/config/landing-content";
import { previewValues, type previewQuery } from "@/lib/tina-preview";
import { clockError, fareError, fareKeys, hoursOrderError, phoneError } from "@/lib/site-validation.mjs";

const anchors: Partial<Record<Section, string>> = {
  howItWorks: "how-it-works",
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

  const edited = data?.site;
  let issue: string | undefined;
  if (section === "settings" && edited && "phone" in edited && "hours" in edited) {
    const { phone, hours } = edited;
    const phoneIssue = phoneError(phone?.tel);
    const opensIssue = clockError(hours?.opens);
    const closesIssue = clockError(hours?.closes);
    issue = phoneIssue ? `Phone: ${phoneIssue}`
      : opensIssue ? `Opening time: ${opensIssue}`
      : closesIssue ? `Closing time: ${closesIssue}`
      : hoursOrderError(hours?.opens, hours?.closes);
  } else if (section === "fares" && edited && "base" in edited) {
    for (const key of fareKeys) {
      const error = fareError(edited[key]);
      if (error) {
        issue = `${key === "perKm" ? "Price per kilometre" : key === "base" ? "Base fare" : "Minimum fare"}: ${error}`;
        break;
      }
    }
  }

  const content = {
    ...landingContent,
    [section]: issue ? original : previewValues(original, edited),
  } as LandingContent;

  return (
    <>
      {issue && <p role="alert">Preview showing published values. {issue}</p>}
      <Landing content={content} preview />
    </>
  );
}
