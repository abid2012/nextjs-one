"use client";

import React from 'react';
import { UserPlus, Users, Headset } from 'lucide-react'; 

const steps = [
  {
    id: "01",
    title: "Add requirements & sign up today",
    icon: <UserPlus className="w-12 h-12 text-gray-800" strokeWidth={1.5} />,
  },
  {
    id: "02",
    title: "Connect with your CSM & onboarding team",
    icon: <Users className="w-12 h-12 text-gray-800" strokeWidth={1.5} />,
  },
  {
    id: "03",
    title: "Meet your STR Assistant next week",
    icon: <Headset className="w-12 h-12 text-gray-800" strokeWidth={1.5} />,
  },
];

const GettingStarted = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Getting Started is <span className="text-[#f0436d]">Easy</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {steps.map((step) => (
            <div key={step.id} className="relative group">
          
              <div className="absolute -top-6 -left-2 z-20 w-14 h-14 bg-white border-4 border-[#f0436d] rounded-full flex items-center justify-center shadow-sm">
                <span className="text-xl font-bold text-gray-900">{step.id}</span>
              </div>

              {/* Card Body */}
              <div className="bg-white rounded-2xl border border-pink-50 p-10 flex flex-col items-center text-center shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 group-hover:shadow-lg group-hover:border-pink-100 h-full pt-16">
                {/* Icon */}
                <div className="mb-8 p-4 rounded-xl bg-gray-50 group-hover:bg-pink-50 transition-colors">
                  {step.icon}
                </div>
                
                {/* Title */}
                <h3 className="text-lg md:text-xl font-bold text-gray-900 leading-snug">
                  {step.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GettingStarted;