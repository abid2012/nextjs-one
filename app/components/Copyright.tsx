"use client";

import React from 'react';
import { AiFillHeart } from 'react-icons/ai'; 

const Copyright = () => {
  return (
    <div className="w-full bg-[#110132] py-4 px-4 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex justify-center items-center">
        <p className="text-white/80 text-sm md:text-base font-light text-center tracking-wide flex items-center gap-1">
          © Copyright {new Date().getFullYear()}, All Rights Reserved
          {/* <span className="font-semibold ml-1">Abid</span> */}
          <AiFillHeart className="text-red-500 animate-pulse inline-block" size={18} />
        </p>
      </div>
    </div>
  );
};

export default Copyright;