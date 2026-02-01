import { useState } from "react";
import Navbar from "../layout/Navbar";
import Navbar3 from "../layout/Navbar3";
import Navbar4 from "../layout/Navbar4";
import DashboardPreview from "../sections/DashboardPreview";
import Footer from "../sections/Footer";
import Footer3 from "../sections/Footer3";
import Footer4 from "../sections/Footer4";
import Gallery4 from "../sections/Gallery4";
import Hero from "../sections/Hero";
import Hero3 from "../sections/Hero3";
import Hero4 from "../sections/Hero4";
import LiveDrops from "../sections/LiveDrops";
import Philosophy4 from "../sections/Philosophy4";
import Process4 from "../sections/Process4";
import Roadmap from "../sections/Roadmap";
import Services from "../sections/Services";
import Team4 from "../sections/Team4";
import Work from "../sections/Work";
import { AnimatePresence } from "framer-motion";
import Preloader4 from "../sections/Preloader4";
import Journal4 from "../sections/Journal4";



const LandingFour = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="bg-white min-h-screen text-black font-sans selection:bg-black selection:text-white">
      
      {/* Preloader blocks interaction until done */}
      <AnimatePresence mode='wait'>
        {isLoading && <Preloader4 setLoading={setIsLoading} />}
      </AnimatePresence>

      {/* Main Site Content */}
      {!isLoading && (
        <main>
          <Navbar4 />
          <Hero4 />
          <Philosophy4 />
          <Gallery4 />
          <Team4 />
          <Process4 />
          <Journal4 /> 
          <Footer4 />
        </main>
      )}
      
    </div>
  );
};

export default LandingFour;