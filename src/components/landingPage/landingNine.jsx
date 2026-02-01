import React from 'react';
import Navbar9 from '../sections/Navbar9';
import Hero9 from '../sections/Hero9';
import Features9 from '../sections/Features9';
import Pricing9 from '../sections/Pricing9';
import Footer9 from '../sections/Footer9';
import Testimonials9 from '../sections/Testimonials9';
import FAQ9 from '../sections/FAQ9';
import CTA9 from '../sections/CTA9';


const LandingNine = () => {
  return (
    <div className="font-sans text-black bg-white selection:bg-black selection:text-white">
      <Navbar9 />
      <Hero9 />
      <Features9 />
<Testimonials9 />
      <Pricing9 />
      <FAQ9 />
      <CTA9 />
      <Footer9 />
    </div>
  );
};

export default LandingNine;