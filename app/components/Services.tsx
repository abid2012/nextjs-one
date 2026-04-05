"use client";

import React from 'react';
import Image from 'next/image';

const services = [
  {
    title: "Manage Property Listings",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    icon: "https://cdn-icons-png.flaticon.com/512/3593/3593983.png", // Replace with your local icons
  },
  {
    title: "Manage Customer Bookings",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    icon: "https://cdn-icons-png.flaticon.com/512/2693/2693507.png",
  },
  {
    title: "Schedule House Cleaning",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    icon: "https://cdn-icons-png.flaticon.com/512/995/995016.png",
  },
  {
    title: "Monitor Guest Reviews",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    icon: "https://cdn-icons-png.flaticon.com/512/1029/1029132.png",
  },
  {
    title: "Track & Report Expenses",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    icon: "https://cdn-icons-png.flaticon.com/512/2654/2654504.png",
  },
  {
    title: "Guest Inquiry & Support",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    icon: "https://cdn-icons-png.flaticon.com/512/1067/1067563.png",
  }
];

const Services = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Our <span className="text-[#f0436d]">Service</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-sm md:text-base">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="p-8 bg-white border border-gray-100 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col items-center text-center"
            >
              
              <div className="w-20 h-20 mb-6 flex items-center justify-center">
                <img 
                  src={service.icon} 
                  alt={service.title} 
                  className="w-full h-full object-contain"
                />
              </div>

              
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#f0436d] transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {service.desc}
              </p>

              
              <button className="mt-auto px-6 py-2 border border-[#f0436d] text-[#f0436d] rounded-full text-sm font-semibold hover:bg-[#f0436d] hover:text-white transition-all">
                Read More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;