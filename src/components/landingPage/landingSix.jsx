import { useState } from "react";
import Navbar5 from "../layout/Navbar5";
import Hero5 from "../sections/Hero5";
import Roster5 from "../sections/Roster5";
import Schedule5 from "../sections/Schedule5";
import Merch5 from "../sections/Merch5";
import Footer5 from "../sections/Footer5";
import Navbar6 from "../sections/Navbar6";
import Footer6 from "../sections/Footer6";
import About6 from "../sections/About6";
import Work6 from "../sections/Work6";
import MarqueScroll from "../sections/MarqueScroll";
import Process6 from "../sections/Process6";
import Awards6 from "../sections/Awards6";
import OurStory from "../sections/OurStory";
import Hero6 from "../sections/Hero6";




const LandingSix = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
<div className="bg-[#111] min-h-screen text-white font-sans selection:bg-white selection:text-black">
      <Navbar6 />
     <Hero6/>
      <Work6 />
       <MarqueScroll />
      <Process6 /> {/* Process Section inserted */}
      <Awards6 />
      <About6 />
      <Footer6 />
    </div>
  );
};

export default LandingSix;