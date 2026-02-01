import Navbar2 from "../layout/Navbar2";
import DashboardPreview from "../sections/DashboardPreview";
import Features2 from "../sections/Features2";
import Footer from "../sections/Footer";
import FooterCTA from "../sections/FooterCTA";
import Hero from "../sections/Hero";
import Hero2 from "../sections/Hero2";
import Pricing2 from "../sections/Pricing2";
import Services from "../sections/Services";
import Testimonials2 from "../sections/Testimonials2";
import Work from "../sections/Work";




// --- MAIN PAGE LAYOUT ---
const LandingTwo = () => {
  return (
     <div className="bg-[#0a0a0a] min-h-screen text-white font-sans selection:bg-[#d946ef] selection:text-white">
      <Navbar2 />
      <Hero2 />
      <Features2/>
      <Testimonials2/>
      <Pricing2 />
      <FooterCTA/>
      
    
    </div>
  );
};

export default LandingTwo;