import Navbar from "../layout/Navbar";
import Navbar3 from "../layout/Navbar3";
import DashboardPreview from "../sections/DashboardPreview";
import Footer from "../sections/Footer";
import Footer3 from "../sections/Footer3";
import Hero from "../sections/Hero";
import Hero3 from "../sections/Hero3";
import LiveDrops from "../sections/LiveDrops";
import Roadmap from "../sections/Roadmap";
import Services from "../sections/Services";
import Work from "../sections/Work";




// --- MAIN PAGE LAYOUT ---
const LandingThree = () => {
  return (
     <div className="bg-[#0a0a0a] min-h-screen text-white font-sans selection:bg-[#d946ef] selection:text-white">
      <Navbar3 />
      <Hero3 />
      <LiveDrops/>
      <Roadmap/>
      <Footer3/>
      
    
    </div>
  );
};

export default LandingThree;