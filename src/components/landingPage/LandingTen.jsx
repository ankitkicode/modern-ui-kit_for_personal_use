import React from 'react';
import Navbar10 from '../sections/Navbar10';
import Hero10 from '../sections/Hero10';
import Details10 from '../sections/Details10';
import Projects10 from '../sections/Projects10';
import Footer10 from '../sections/Footer10';
import Services10 from '../sections/Services10';
import Team10 from '../sections/Team10';
import Awards10 from '../sections/Awards10';

const LandingTen = () => {
  return (
    <div className="bg-[#F5F5F0] min-h-screen text-[#1a1a1a] font-sans selection:bg-[#1a1a1a] selection:text-[#F5F5F0]">
     <Navbar10 />
      <Hero10 />
      <Details10 />
      <Projects10 />
      <Services10 />
      <Team10 />
      <Awards10 />
      <Footer10 />
    </div>
  );
};

export default LandingTen;