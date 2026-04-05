"use client";

import React from 'react';
import Link from 'next/link';

const Hero: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen bg-white overflow-hidden flex flex-col items-center justify-center text-center px-4 py-20">
      
      
      <div className="absolute inset-0 z-0 opacity-[0.1]" 
           style={{ 
             backgroundImage: 'linear-gradient(#ccc 1px, transparent 1px), linear-gradient(90deg, #ccc 1px, transparent 1px)', 
             backgroundSize: '40px 40px' 
           }}>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        
        
        <div className="absolute inset-0 pointer-events-none -z-10 hidden lg:block">
          {/* Airbnb Icon */}
          <div className="absolute -top-10 -left-20 rotate-[-15deg]">
             <div className="w-16 h-16 bg-[#FF5A5F] rounded-2xl shadow-lg flex items-center justify-center p-3">
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_Bélo.svg" alt="Airbnb" className="brightness-0 invert" />
             </div>
          </div>
          {/* Booking Icon */}
          <div className="absolute top-10 -right-20 rotate-[15deg]">
             <div className="w-16 h-16 bg-[#003580] rounded-2xl flex items-center justify-center text-white font-bold text-3xl shadow-lg">B.</div>
          </div>
          {/* Vrbo Icon */}
          <div className="absolute bottom-10 -left-10 rotate-[12deg]">
             <div className="w-16 h-16 bg-[#001746] rounded-2xl flex items-center justify-center shadow-lg text-white font-serif text-3xl">V</div>
          </div>
          {/* Tripadvisor Icon */}
          <div className="absolute bottom-20 -right-20 rotate-[-10deg]">
             <div className="w-16 h-16 bg-[#34E0A1] rounded-2xl flex items-center justify-center shadow-lg text-2xl">🦉</div>
          </div>
        </div>

        {/* Text Section */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-black tracking-tight leading-tight mb-6">
          Airbnb Assistants For <br className="hidden md:block" /> Property Management
        </h1>
        
        <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
          et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col items-center gap-6">
          <button className="bg-[#f0436d] text-white px-10 py-4 rounded-md font-semibold text-lg flex items-center gap-2 hover:bg-[#d93a5f] transition-all shadow-lg active:scale-95 group">
            Schedule A Meeting <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
          
          <Link href="#" className="text-gray-900 font-bold border-b-2 border-black pb-1 hover:text-[#f0436d] hover:border-[#f0436d] transition-all">
            See Pricing
          </Link>
        </div>
      </div>

      <div className="mt-20 relative z-10">
        <p className="text-gray-900 font-bold text-lg md:text-xl">
          Trusted by leaders in 50+ industries
        </p>
      </div>

    </section>
  );
};

export default Hero;