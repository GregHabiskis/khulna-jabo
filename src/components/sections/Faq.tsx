"use client";

import { Accordion } from "@heroui/react";
import { ChevronDown } from "lucide-react";
import { site } from "@/config/site";

const faqs = [
  {
    question: "How do I book a ride?",
    answer:
      "Fill in the booking form with your name, phone number, pickup point, destination and date. You can also call or message us on WhatsApp. A rider calls you back to confirm.",
  },
  {
    question: "How much will my ride cost?",
    answer:
      "Every trip uses the same three numbers: a base fare, a per-kilometre rate, and a minimum fare. The rider confirms the exact fare with you before you set off.",
  },
  {
    question: "Do I need to download an app?",
    answer:
      "No. Khulna Jabo works through this page, a phone call, or WhatsApp. There is no account and nothing to install.",
  },
  {
    question: "Is a helmet provided?",
    answer:
      "Yes. Ask for the spare helmet when you book and the rider will bring it. Wearing a helmet is required for every passenger on every trip.",
  },
  {
    question: "How do I pay?",
    answer:
      "Pay the rider in cash when you reach your destination. No card, wallet, or advance payment is needed.",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "We currently list " +
      site.serviceAreas.length +
      " areas across Khulna, including " +
      site.serviceAreas.slice(0, 4).join(", ") +
      " and more. If your pickup is not listed, call us and we will check whether a rider is nearby.",
  },
];

export default function Faq() {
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
            Questions, answered.
          </h2>
          <p className="mt-3 max-w-sm text-base leading-7 text-muted">
            The short version of what most passengers ask before their first
            ride.
          </p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
            Still unsure? Call{" "}
            <a
              href={site.phone.call}
              className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
            >
              {site.phone.display}
            </a>
            .
          </p>
        </div>

        <Accordion
          variant="surface"
          className="w-full border border-border/80 shadow-surface"
        >
          {faqs.map((faq) => (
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
                <Accordion.Body>{faq.answer}</Accordion.Body>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
