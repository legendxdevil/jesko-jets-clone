import Navbar from "@/components/Navbar";
import HeroScroll from "@/components/HeroScroll";
import About from "@/components/About";
import FleetSection from "@/components/FleetSection";
import PlaneMorph from "@/components/PlaneMorph";
import BenefitsSection from "@/components/BenefitsSection";
import GlobeFooter from "@/components/GlobeFooter";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroScroll />        {/* /public/sequence-1/ — cloud scrollytelling */}
      <About />             {/* Stats, pillars, brand statement */}
      <FleetSection />      {/* Gulfstream 650ER specs card */}
      <PlaneMorph />        {/* /public/sequence-2/ — jet morph sequence */}
      <BenefitsSection />   {/* 4 benefit cards + city ticker */}
      <GlobeFooter />       {/* /public/globe-loop.mp4 full-bleed */}
      <ContactCTA />
      <Footer />
    </main>
  );
}
