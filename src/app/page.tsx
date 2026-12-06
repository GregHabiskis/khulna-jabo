import Landing from "@/components/Landing";
import { landingContent } from "@/config/landing-content";
import { site } from "@/config/site";
import { faqAnswer } from "@/lib/faq-copy";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TaxiService",
        name: site.name,
        telephone: site.phone.tel,
        url: site.url,
        areaServed: { "@type": "City", name: site.location.city },
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: site.serviceHours.opens,
          closes: site.serviceHours.closes,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: landingContent.faq.faqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: faqAnswer(answer, site.serviceAreas, landingContent.faq.areaSeparator) },
        })),
      },
    ],
  };

  return (
    <>
      <Landing content={landingContent} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }} />
    </>
  );
}
