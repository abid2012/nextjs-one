"use client";

import React from 'react';

const ContactCTA = () => {
  return (
    <section className="py-12 px-4">
      <div className="max-w-7xl mx-auto bg-[#f9fafb] rounded-[32px] p-8 md:p-12 text-center">
        <div className="flex justify-center -space-x-3 mb-8">
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border-4 border-white overflow-hidden shadow-sm">
            <img 
              src="/images/esther.png"
              alt="Team Member" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-14 h-14 md:w-20 md:h-20 rounded-full border-4 border-white overflow-hidden shadow-md z-10 -mt-1 md:-mt-2">
            <img 
              src="/images/man.png" 
              alt="Team Member" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border-4 border-white overflow-hidden shadow-sm">
            <img 
              src="/images/robert.png" 
              alt="Team Member" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        
        <h3 className="text-2xl md:text-3xl font-bold text-[#101828] mb-3">
          Still have Questions?
        </h3>
        <p className="text-gray-500 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          Can't find the answer you're looking for? Please chat to our friendly team.
        </p>

    
        <button className="bg-[#f0436d] text-white px-8 py-3.5 rounded-xl font-bold text-lg hover:bg-[#d93a5f] transition-all shadow-lg active:scale-95">
          Get in touch
        </button>
      </div>
    </section>
  );
};

export default ContactCTA;