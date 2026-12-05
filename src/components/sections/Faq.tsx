"use client";

import { Accordion } from "@heroui/react";
import { ChevronDown } from "lucide-react";
import { site as defaultSite, type Site } from "@/config/site";

import defaultCopy from "../../../content/site/faq.json";

export default function Faq({
  copy = defaultCopy,
  site = defaultSite,
}: { copy?: typeof defaultCopy; site?: Site } = {}) {
  function fillServiceAreas(answer: string) {
    return answer.replace(/\{areaCount\}|\{areaExamples\}/g, (token) =>
      token === "{areaCount}"
        ? String(site.serviceAreas.length)
        : site.serviceAreas.slice(0, 4).join(copy.areaSeparator),
    );
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="border-t border-border/70"
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
        <div>
          <h2
            id="faq-title"
            className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl"
          >
            {copy.heading}
          </h2>
          <p className="mt-3 max-w-sm text-base leading-7 text-muted">
            {copy.description}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
            {copy.contactBefore}
            <a
              href={site.phone.call}
              className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
            >
              {site.phone.display}
            </a>
            {copy.contactAfter}
          </p>
        </div>

        <Accordion
          variant="surface"
          className="w-full border border-border/80 shadow-surface"
        >
          {copy.faqs.map((faq) => (
            <Accordion.Item key={faq.question} id={faq.question}>
              <Accordion.Heading>
                <Accordion.Trigger>
                  {faq.question}
                  <Accordion.Indicator>
                    <ChevronDown className="size-4" aria-hidden="true" />
                  </Accordion.Indicator>
                </Accordion.Trigger>
              </Accordion.Heading>
              <Accordion.Panel>
                <Accordion.Body>{fillServiceAreas(faq.answer)}</Accordion.Body>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
