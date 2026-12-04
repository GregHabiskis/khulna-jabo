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

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <HowItWorks />
        <WhyUs />
        <Fares />
        <Coverage />
        <Safety />
        <Faq />
        <LeadForm />
      </main>
      <Footer />
    </>
  );
}
