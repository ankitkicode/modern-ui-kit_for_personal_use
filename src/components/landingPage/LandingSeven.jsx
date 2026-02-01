import React from 'react';
import Hero7 from '../sections/Hero7';
import Navbar7 from '../layout/Navbar7';
import Collection7 from '../sections/Collection7';
import Lookbook7 from '../sections/Lookbook7';
import Journal7 from '../sections/Journal7';
import Footer7 from '../sections/Footer7';


const LandingSeven = () => {
  return (
    // Default Font: Serif for that luxury feel
    <div className="bg-white min-h-screen text-black font-sans selection:bg-[#D4AF37] selection:text-white">
      <Navbar7 />
      <Hero7 />
      <Collection7/>
      <Lookbook7/>
      <Journal7 />
      <Footer7 />
    </div>
  );
};

export default LandingSeven;