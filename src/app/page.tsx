import ApproachSection from "@/components/site/approach-section";
import AreasServedSection from "@/components/site/areas-served-section";
import ContactSection from "@/components/site/contact-section";
import FamilySection from "@/components/site/family-section";
import HeroSection from "@/components/site/hero-section";
import SiteFooter from "@/components/site/site-footer";
import SiteHeader from "@/components/site/site-header";
import SupportSection from "@/components/site/support-section";
import { journeySteps, services } from "@/content/home";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="home">
        <HeroSection />
        <AreasServedSection />
        <SupportSection services={services} />
        <ApproachSection steps={journeySteps} />
        <FamilySection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
