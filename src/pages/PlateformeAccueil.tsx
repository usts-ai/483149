import React from "react";
import PlateformeHeader from "../components/plateforme/PlateformeHeader";
import PlateformeFooter from "../components/plateforme/PlateformeFooter";
import HeroSection from "../components/plateforme/HeroSection";
import FeaturesSection from "../components/plateforme/FeaturesSection";
import RealtimeSection from "../components/plateforme/RealtimeSection";
import StackSection from "../components/plateforme/StackSection";
import StatsSection from "../components/plateforme/StatsSection";

const PlateformeAccueil: React.FC = () => {
  return (
    <div className="min-h-svh bg-[#0a0a0f] font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-white antialiased">
      <PlateformeHeader />
      <main>
        <HeroSection />
        <FeaturesSection />
        <RealtimeSection />
        <StackSection />
        <StatsSection />
      </main>
      <PlateformeFooter />
    </div>
  );
};

export default PlateformeAccueil;
