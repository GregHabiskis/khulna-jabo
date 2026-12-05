import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import WhyUs from "@/components/sections/WhyUs";
import Fares from "@/components/sections/Fares";
import Coverage from "@/components/sections/Coverage";
import Safety from "@/components/sections/Safety";
import Faq from "@/components/sections/Faq";
import LeadForm from "@/components/sections/LeadForm";
import Footer from "@/components/sections/Footer";
import { createSite } from "@/config/site";
import type { LandingContent } from "@/config/landing-content";

export default function Landing({ content, preview = false }: { content: LandingContent; preview?: boolean }) {
  const site = createSite(content.settings, content.fares);
  return (
    <>
      <Navbar copy={content.navbar} site={site} />
      <main id="main">
        <Hero copy={content.hero} site={site} />
        <HowItWorks copy={content.howItWorks} />
        <WhyUs copy={content.whyUs} />
        <Fares copy={content.fares} site={site} />
        <Coverage copy={content.coverage} site={site} />
        <Safety copy={content.safety} />
        <Faq copy={content.faq} site={site} />
        <LeadForm copy={content.leadForm} site={site} preview={preview} />
      </main>
      <Footer copy={content.footer} site={site} />
    </>
  );
}
