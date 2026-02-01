import { useState } from "react";
import Navbar5 from "../layout/Navbar5";
import Hero5 from "../sections/Hero5";
import Roster5 from "../sections/Roster5";
import Schedule5 from "../sections/Schedule5";
import Merch5 from "../sections/Merch5";
import Footer5 from "../sections/Footer5";




const LandingFive = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
<div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-[#ff003c] selection:text-white">
      <Navbar5 />
      <Hero5 />
      <Roster5/>
      <Schedule5/>
      <Merch5/>
      <Footer5/>

    </div>
  );
};

export default LandingFive;