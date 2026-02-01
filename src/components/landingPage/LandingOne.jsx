import Navbar from "../layout/Navbar";
import DashboardPreview from "../sections/DashboardPreview";
import Footer from "../sections/Footer";
import Hero from "../sections/Hero";
import Services from "../sections/Services";
import Work from "../sections/Work";




// --- MAIN PAGE LAYOUT ---
const LandingOne = () => {
  return (
     <div className="bg-[#0a0a0a] min-h-screen text-white font-sans selection:bg-[#d946ef] selection:text-white">
      <Navbar />
      <Hero />
      <Services/>
      <Work/>
      <DashboardPreview />
      <Footer/>
      
    
    </div>
  );
};

export default LandingOne;