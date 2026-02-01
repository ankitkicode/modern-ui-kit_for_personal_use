import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";

// Animation variants for consistency
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  visible: { transition: { staggerChildren: 0.2 } },
};

const OurStory = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      
      {/* 1. Hero Section */}
      <section className="relative py-24 px-6 text-center bg-gray-50 overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-emerald-100/30 rounded-full blur-3xl -z-10" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="max-w-4xl mx-auto"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold tracking-wider mb-4 uppercase">
            About Us
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Our Story
          </h1>
          <p className="text-gray-500 text-lg md:text-xl font-medium leading-relaxed max-w-2xl mx-auto">
            From a simple idea to a powerful wellness movement — this is how
            <span className="text-emerald-600"> Yogshala</span> was born.
          </p>
        </motion.div>
      </section>

      {/* 2. Story Content & Flat Card */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Built with Purpose <span className="text-2xl align-middle">🌿</span>
            </h2>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                Yogshala started with a single belief — that wellness should be
                simple, accessible, and deeply transformative. In a fast-moving
                world, we saw the need for a platform that reconnects people with
                their mind, body, and breath.
              </p>
              <p>
                What began as a small vision has now grown into a trusted space for
                yoga lovers, trainers, and wellness seekers across the country.
              </p>
            </div>

            <div className="mt-8">
              <button className="group inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white bg-emerald-600 rounded-xl shadow-lg shadow-emerald-200 hover:bg-emerald-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                Join Our Journey
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          {/* Right Info Card (Flat styling as requested) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-10 rounded-3xl bg-gray-50 border border-gray-100 relative hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Why Yogshala Exists
            </h3>

            <ul className="space-y-4">
              {[
                "To make yoga accessible to everyone",
                "To empower trainers with better visibility",
                "To build a community driven by wellness",
                "To blend tradition with modern technology",
              ].map((item, index) => (
                <li key={index} className="flex items-start text-gray-600">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 mr-3 flex-shrink-0" />
                  <span className="text-base font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 3. Vision + Mission */}
      <section className="bg-gray-50/50 py-24 px-6 border-y border-gray-100">
        <motion.div 
          className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {/* Vision Card */}
          <motion.div 
            variants={fadeInUp}
            className="p-10 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-6 text-emerald-600">
               {/* Icon Placeholder */}
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h20"/><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6"/><path d="M22 6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v6h20V6z"/></svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Our Vision
            </h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              To become India’s most trusted digital wellness platform that
              connects people with authentic yoga experiences anytime, anywhere.
            </p>
          </motion.div>

          {/* Mission Card */}
          <motion.div 
            variants={fadeInUp}
            className="p-10 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6 text-blue-600">
                {/* Icon Placeholder */}
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Our Mission
            </h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              To simplify wellness through technology, empower trainers, and help
              millions live healthier, more balanced lives.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* 4. CTA Section */}
      <section className="py-24 px-6 text-center">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
            The Journey Has Just Begun
          </h2>
          <p className="text-gray-500 text-lg md:text-xl mb-10 leading-relaxed">
            Be a part of a growing wellness revolution. Whether you are a
            learner, trainer, or enthusiast — Yogshala is your home.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-3.5 text-base font-semibold text-white bg-emerald-600 rounded-xl shadow-lg shadow-emerald-200 hover:bg-emerald-700 hover:-translate-y-1 transition-all duration-300">
              Get Started
            </button>
            <button className="px-8 py-3.5 text-base font-semibold text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 hover:-translate-y-1 transition-all duration-300">
              Contact Us
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default OurStory;