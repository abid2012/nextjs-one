"use client";

import React from 'react';
import Image from 'next/image';

const TrustedLogos: React.FC = () => {
  
  const logos = [
    { src: '/images/airbnb.png', width: 120 },
    { src: '/images/booking.png', width: 140 },
    { src: '/images/vrbo.png', width: 100 },
    { src: '/images/tripadvisor.png', width: 140 },
    { src: '/images/agoda.png', width: 100 },
    { src: '/images/expedia.png', width: 120 },
  ];

  const getResponsiveWidth = (width: number) => {
    if (width >= 140) return 'w-[70px] sm:w-[100px] md:w-[120px] lg:w-[140px]';
    if (width >= 120) return 'w-[60px] sm:w-[85px] md:w-[100px] lg:w-[120px]';
    return 'w-[50px] sm:w-[70px] md:w-[85px] lg:w-[100px]';
  };

  return (
    <section className="w-full bg-[#f8f9fa] py-6 sm:py-8 md:py-10 border-y border-gray-100 overflow-x-auto">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
        
        <div className="flex flex-nowrap items-center justify-start md:justify-between gap-3 sm:gap-5 md:gap-8 lg:gap-10 min-w-max md:min-w-0">
          
          {logos.map((logo, index) => (
            <div key={index} className="flex justify-center items-center shrink-0">
              <Image
                src={logo.src}
                alt="Partner Logo"
                width={logo.width}
                height={40}
                className={`object-contain ${getResponsiveWidth(logo.width)}`}
                style={{ height: 'auto', width: 'auto' }}
                priority={true}
              />
            </div>
          ))}

          <div className="flex flex-col leading-none text-black shrink-0 select-none border-l border-gray-200 pl-3 sm:pl-5 md:pl-7 lg:pl-9">
            <span className="text-sm sm:text-lg md:text-xl lg:text-2xl font-bold tracking-tighter">home</span>
            <div className="flex items-end">
              <span className="text-sm sm:text-lg md:text-xl lg:text-2xl font-bold tracking-tighter">to go</span>
              <span className="w-1.5 h-0.5 sm:w-2.5 sm:h-1 md:w-3.5 md:h-1.5 lg:w-4 lg:h-1.5 bg-black ml-0.5 sm:ml-1 mb-0.5 sm:mb-1"></span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TrustedLogos;