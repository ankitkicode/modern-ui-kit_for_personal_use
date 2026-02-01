import React from "react";
import Navbar11 from "../layout/Navbar11";
import Hero11 from "../sections/Hero11";
import StatsTicker from "../cards/StatsTicker";
import FeaturesGrid from "../cards/FeaturesGrid";
import Footer11 from "../sections/Footer11";
import TrustSection from "../sections/TrustSection";
import ComparisonTable from "../sections/ComparisonTable";
import AppShowcase from "../sections/AppShowcase";
import WealthEcosystem from "../sections/WealthEcosystem";


const LandingEleven = () => {
  return (
    <div className="min-h-screen bg-[#02040a] text-zinc-100 font-sans selection:bg-emerald-500 selection:text-black overflow-x-hidden">
   <Navbar11 />
      
      {/* 1. Hero */}
      <Hero11 />
      
      {/* 2. Social Proof */}
      <StatsTicker />
      
      {/* 3. Main Features */}
      <FeaturesGrid />
      
      {/* 4. Comparison (Why Us) */}
    <ComparisonTable />

    <WealthEcosystem/>
      
      {/* 5. Mobile App Detail */}
      <AppShowcase />
      
      {/* 6. Testimonials */}
      <TrustSection />
      
      {/* 7. Footer */}
      <Footer11 />
    </div>
  );
};

export default LandingEleven;