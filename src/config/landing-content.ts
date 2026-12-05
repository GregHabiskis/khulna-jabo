import settings from "../../content/site/settings.json";
import navbar from "../../content/site/navbar.json";
import hero from "../../content/site/hero.json";
import howItWorks from "../../content/site/howItWorks.json";
import whyUs from "../../content/site/whyUs.json";
import fares from "../../content/site/fares.json";
import coverage from "../../content/site/coverage.json";
import safety from "../../content/site/safety.json";
import faq from "../../content/site/faq.json";
import leadForm from "../../content/site/leadForm.json";
import footer from "../../content/site/footer.json";

export const landingContent = {
  settings, navbar, hero, howItWorks, whyUs, fares, coverage, safety, faq, leadForm, footer,
};

export type LandingContent = typeof landingContent;
export type Section = keyof LandingContent;
