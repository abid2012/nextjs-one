"use client";

import React from 'react';
import { Check } from 'lucide-react';

const WhyChooseUs = () => {
  const reasons = [
    "Brilliant Client Service",
    "Flexibility & Adaptibility",
    "We make it Personal",
    "We have expart in our team"
  ];

  return (
    <section className="py-16 px-4 md:px-10">
     
      <div className="max-w-7xl mx-auto bg-[#fff0f3] rounded-[40px] p-8 md:p-16 relative overflow-hidden flex flex-col lg:flex-row items-center min-h-[600px]">
        
        {/* Left Content */}
        <div className="w-full lg:w-1/2 z-10 space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] leading-tight">
            Few Reasons Why you <br /> Choose us?
          </h2>
          
          <p className="text-gray-600 text-lg max-w-md leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
          </p>

          <ul className="space-y-4">
            {reasons.map((reason, index) => (
              <li key={index} className="flex items-center gap-4">
                <div className="w-6 h-6 bg-[#fbcfe8] rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-[#f0436d]" strokeWidth={3} />
                </div>
                <span className="text-lg font-semibold text-[#1a1a1a]">{reason}</span>
              </li>
            ))}
          </ul>

          <button className="bg-[#f0436d] text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-2 hover:bg-[#d93a5f] transition-all shadow-lg active:scale-95">
            Schedule A Meeting <span>→</span>
          </button>
        </div>

        
        <div className="w-full lg:w-1/2 relative mt-16 lg:mt-0 h-[500px] flex items-center justify-center">
          
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[450px] md:h-[450px] bg-[#fbcfe8] rounded-full opacity-60 z-0"></div>

          <div className="relative z-20 w-[280px] h-[280px] md:w-[380px] md:h-[380px] overflow-hidden rounded-full border-8 border-white shadow-2xl">
            <img 
              src="/images/man.png" 
              alt="Professional Person" 
              className="w-full h-full object-cover object-top" 
            />
          </div>

          {/* Floating Rating Card (Top Left) */}
          <div className="absolute top-4 left-0 md:-left-8 z-30 bg-white p-3 rounded-2xl shadow-xl flex gap-4 items-center max-w-[220px] scale-90 md:scale-100">
             <img src="/images/room.png" className="w-16 h-12 rounded-lg object-cover" />
             <div>
                <div className="flex text-yellow-400 text-[10px] mb-1">★★★★</div>
                <p className="text-xs font-bold text-[#f0436d]">$75<span className="text-gray-400 font-normal">/night</span></p>
             </div>
          </div>

         
          <div className="absolute bottom-4 left-0 md:-left-4 z-30 bg-white p-4 rounded-3xl shadow-2xl scale-75 md:scale-90">
             <div className="flex justify-between items-center mb-3 border-b pb-2">
                <div className="w-16 h-2 bg-[#fff0f3] rounded"></div>
                <div className="flex gap-1 text-white">
                   <div className="w-5 h-5 bg-[#312e81] rounded flex items-center justify-center text-[10px]">{"<"}</div>
                   <div className="w-5 h-5 bg-[#312e81] rounded flex items-center justify-center text-[10px]">{">"}</div>
                </div>
             </div>
             <img src="/images/calendar.png" className="w-32 h-auto" alt="Calendar" />
          </div>

          
          <div className="absolute top-8 right-0 md:-right-4 z-30 bg-white p-3 rounded-3xl shadow-xl grid grid-cols-2 gap-2 w-32 scale-90 md:scale-100">
             <div className="bg-[#f0436d] p-1.5 rounded-lg flex items-center justify-center"><img src="/images/airbnb.png" className="w-full h-auto" /></div>
             <div className="bg-[#0c1b3d] p-1.5 rounded-lg flex items-center justify-center"><img src="/images/vrbo.png" className="w-full h-auto" /></div>
             <div className="bg-[#003580] p-1.5 rounded-lg flex items-center justify-center"><img src="/images/booking.png" className="w-full h-auto" /></div>
             <div className="bg-[#34e0a1] p-1.5 rounded-lg flex items-center justify-center"><img src="/images/tripadvisor.png" className="w-full h-auto" /></div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;