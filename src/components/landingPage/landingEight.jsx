import React from 'react';
import Navbar8 from '../sections/Navbar8';
import Hero8 from '../sections/Hero8';
import Features8 from '../sections/Features8';
import Pricing8 from '../sections/Pricing8';
import Logos8 from '../sections/Logos8';
import Testimonials8 from '../sections/Testimonials8';
import FAQ8 from '../sections/FAQ8';
import Footer8 from '../sections/Footer8';


const LandingEight = () => {
  return (
   <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-pink-500 selection:text-white">
      <Navbar8 />
      <Hero8 />
      <Logos8 />
      <Features8 />
      <Testimonials8 />
      <Pricing8 />
      <FAQ8 />
      <Footer8 />
    </div>
  );
};

export default LandingEight;