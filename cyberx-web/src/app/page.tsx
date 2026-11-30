import BackgroundEffects from "@/components/background/BackgroundEffects";
import CyberStage from "@/components/canvas/CyberStage";
import Navbar from "@/components/layout/Navbar";
import JourneyIndicator from "@/components/layout/JourneyIndicator";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/hero/Hero";
import CapabilitiesSection from "@/components/sections/CapabilitiesSection";
import ModulesSection from "@/components/sections/ModulesSection";
import TerminalShowcase from "@/components/sections/TerminalShowcase";
import ReportsSection from "@/components/sections/ReportsSection";
import InstallationSection from "@/components/sections/InstallationSection";
import DocsCTASection from "@/components/sections/DocsCTASection";
import OpenSourceSection from "@/components/sections/OpenSourceSection";

export default function HomePage() {
  return (
    <>
      <BackgroundEffects />
      <CyberStage />
      <Navbar />
      <JourneyIndicator />
      <main className="cx-world">
        <Hero />
        <CapabilitiesSection />
        <ModulesSection />
        <TerminalShowcase />
        <ReportsSection />
        <InstallationSection />
        <DocsCTASection />
        <OpenSourceSection />
      </main>
      <Footer />
    </>
  );
}
