"use client";

import React from 'react';
import Image from 'next/image';

const tools = [
  { id: 1, name: "PriceLabs", logo: "/images/pricelabs.png" },
  { id: 2, name: "Wheelhouse", logo: "/images/wheelhouse.png" },
  { id: 3, name: "Beyond Pricing", logo: "/images/beyond.png" },
  { id: 4, name: "Hostfully", logo: "/images/hostfully.png" },
  { id: 5, name: "Guesty For Hosts", logo: "/images/guesty.png" },
  { id: 6, name: "Lodgify", logo: "/images/logdify.png" },
  { id: 7, name: "Hostfully 2", logo: "/images/hostfully.png" },
  { id: 8, name: "Guesty 2", logo: "/images/guesty.png" },
  { id: 9, name: "Lodgify 2", logo: "/images/logdify.png" },
];

const Tools = () => {
  return (
    <section className="py-20 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-6">
        
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Our <span className="text-[#f0436d]">Tools</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-3xl mx-auto text-sm md:text-base leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {tools.map((tool, index) => (
            <div 
              key={tool.id}
              className={`bg-white p-8 rounded-2xl flex items-center justify-center h-36 border transition-all duration-300 group cursor-pointer
                ${index === 0 
                  ? 'border-pink-100 shadow-[0_10px_30px_-10px_rgba(240,67,109,0.2)]' 
                  : 'border-transparent shadow-sm hover:shadow-md'
                }`}
            >
              <div className="relative w-full h-12 flex items-center justify-center">
                <img 
                  src={tool.logo} 
                  alt={tool.name}
                  className="max-h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tools;