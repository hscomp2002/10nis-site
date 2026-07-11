import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import TrustedMarquee from "@/components/sections/TrustedMarquee";
import Benefits from "@/components/sections/Benefits";
import FeatureRows from "@/components/sections/FeatureRows";
import Testimonials from "@/components/sections/Testimonials";
import PricingSection from "@/components/sections/PricingSection";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";

// Force this page to render on the server for every request (no static
// generation / no client-side-only rendering) so crawlers always receive
// fully-rendered HTML.
export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustedMarquee />
        <Benefits />
        <FeatureRows />
        <Testimonials />
        <PricingSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
