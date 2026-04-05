"use client";

import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { motion } from 'framer-motion';

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: "Freebie",
      price: "0",
      desc: "Ideal for individuals who need quick access to basic features.",
      features: [
        { text: "20,000+ of PNG & SVG graphics", included: true },
        { text: "Access to 100 million stock images", included: true },
        { text: "Upload custom icons and fonts", included: false },
        { text: "Unlimited Sharing", included: false },
        { text: "Upload graphics & video in up to 4k", included: false },
        { text: "Unlimited Projects", included: false },
        { text: "Instant Access to our design system", included: false },
        { text: "Create teams to collaborate on designs", included: false },
      ],
      highlight: false,
    },
    {
      name: "Professional",
      price: isYearly ? "19" : "25",
      desc: "Ideal for individuals who need advanced features and tools for client work.",
      features: [
        { text: "20,000+ of PNG & SVG graphics", included: true },
        { text: "Access to 100 million stock images", included: true },
        { text: "Upload custom icons and fonts", included: true },
        { text: "Unlimited Sharing", included: true },
        { text: "Upload graphics & video in up to 4k", included: true },
        { text: "Unlimited Projects", included: true },
        { text: "Instant Access to our design system", included: false },
        { text: "Create teams to collaborate on designs", included: false },
      ],
      highlight: true,
    },
    {
      name: "Enterprise",
      price: isYearly ? "75" : "100",
      desc: "Ideal for businesses who need personalized services and security for large teams.",
      features: [
        { text: "20,000+ of PNG & SVG graphics", included: true },
        { text: "Access to 100 million stock images", included: true },
        { text: "Upload custom icons and fonts", included: true },
        { text: "Unlimited Sharing", included: true },
        { text: "Upload graphics & video in up to 4k", included: true },
        { text: "Unlimited Projects", included: true },
        { text: "Instant Access to our design system", included: true },
        { text: "Create teams to collaborate on designs", included: true },
      ],
      highlight: false,
    },
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- Header Section --- */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Airnbn Assistent <span className="text-[#f0436d]">pricing</span>
          </h2>
          <p className="text-gray-600 text-lg mb-10">Choose a plan that’s right for you</p>

          {/* Toggle with Arrow Design */}
          <div className="relative flex items-center justify-center gap-4 md:gap-6 max-w-fit mx-auto">
            <span className={`text-sm md:text-base font-semibold ${!isYearly ? 'text-gray-900' : 'text-gray-400'}`}>
              Pay Monthly
            </span>
            
            <button 
              onClick={() => setIsYearly(!isYearly)}
              className="w-14 h-7 md:w-16 md:h-8 bg-gray-300 rounded-full relative p-1 transition-colors"
            >
              <motion.div 
                animate={{ x: isYearly ? '100%' : '0%' }}
                style={{ marginLeft: isYearly ? '-4px' : '0' }}
                className="w-5 h-5 md:w-6 md:h-6 bg-white rounded-full shadow-sm"
              />
            </button>

            <span className={`text-sm md:text-base font-semibold ${isYearly ? 'text-gray-900' : 'text-gray-400'}`}>
              Pay Yearly
            </span>

            
            <div className="absolute -right-24 md:-right-36 -bottom-6 md:-bottom-2 flex items-center">
              <svg width="60" height="35" viewBox="0 0 74 38" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#f0436d] w-10 h-8 md:w-16 md:h-12">
                <path d="M1 18C15 18 25 35 45 35C65 35 72 15 65 5C58 -5 45 10 55 20C60 25 70 20 72 18M72 18L65 12M72 18L72 26" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="text-[#f0436d] font-bold text-xs md:text-base ml-1 mt-4 md:mt-6 whitespace-nowrap">
                Save 25%
              </span>
            </div>
          </div>
        </div>

        {/* --- Pricing Cards Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mt-10">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative p-8 rounded-2xl border transition-all duration-300 ${
                plan.highlight 
                ? 'bg-[#f0436d] text-white border-[#f0436d] shadow-2xl md:scale-105 z-10' 
                : 'bg-white text-gray-900 border-gray-100 shadow-sm'
              }`}
            >
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <p className={`text-sm mb-6 leading-relaxed ${plan.highlight ? 'text-pink-100' : 'text-gray-500'}`}>
                {plan.desc}
              </p>
              
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold">${plan.price}</span>
                <span className={`text-sm font-medium ${plan.highlight ? 'text-pink-100' : 'text-gray-400'}`}>/ Month</span>
              </div>

              <button className={`w-full py-3 rounded-lg font-semibold border mb-8 transition-all ${
                plan.highlight 
                ? 'bg-white text-[#f0436d] hover:bg-pink-50' 
                : 'bg-white text-[#f0436d] border-[#f0436d] hover:bg-pink-50'
              }`}>
                Get Started Now
              </button>

              <ul className="space-y-4">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-3 text-sm">
                    <div className={`mt-0.5 rounded-full p-0.5 flex-shrink-0 ${
                      plan.highlight 
                      ? (feature.included ? 'bg-white/20' : 'bg-transparent') 
                      : (feature.included ? 'bg-pink-100' : 'bg-gray-100')
                    }`}>
                      {feature.included 
                        ? <Check className={`w-3.5 h-3.5 ${plan.highlight ? 'text-white' : 'text-[#f0436d]'}`} />
                        : <X className={`w-3.5 h-3.5 ${plan.highlight ? 'text-white/40' : 'text-gray-400'}`} />
                      }
                    </div>
                    <span className={feature.included ? 'opacity-100' : 'opacity-40'}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;