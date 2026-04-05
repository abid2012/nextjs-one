"use client";

import React from 'react';
import { FaTwitter, FaFacebookF, FaInstagram, FaGithub } from 'react-icons/fa'; // npm install react-icons

const Footer = () => {
  return (
    <footer className="w-full bg-white pt-10 pb-10 px-6 md:px-16 lg:px-24">
      <hr className="border-t border-gray-200 mb-16" />

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
        
        
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center">
           
            <img 
              src="/images/google.png" 
              alt="Google Logo" 
              className="h-auto w-auto object-contain" 
            />
          </div>
          <p className="text-gray-500 text-[16px] leading-relaxed max-w-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Nullam dictum aliquet accumsan porta lectus ridiculus in mattis.
          </p>
          
          
          <div className="flex gap-4">
            {[FaTwitter, FaFacebookF, FaInstagram, FaGithub].map((Icon, index) => (
              <a 
                key={index}
                href="#" 
                className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-200 text-gray-600 hover:bg-[#f0436d] hover:text-white transition-all duration-300"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        
        <div className="lg:pl-10">
          <h4 className="font-bold text-[#101828] mb-6 text-sm uppercase tracking-wider">Company</h4>
          <ul className="space-y-4 text-gray-600 text-[15px]">
            <li><a href="#" className="hover:text-[#f0436d] transition-colors">About</a></li>
            <li><a href="#" className="hover:text-[#f0436d] transition-colors">Features</a></li>
            <li><a href="#" className="hover:text-[#f0436d] transition-colors">Works</a></li>
            <li><a href="#" className="hover:text-[#f0436d] transition-colors">Career</a></li>
          </ul>
        </div>

       
        <div>
          <h4 className="font-bold text-[#101828] mb-6 text-sm uppercase tracking-wider">Help</h4>
          <ul className="space-y-4 text-gray-600 text-[15px]">
            <li><a href="#" className="hover:text-[#f0436d] transition-colors">Customer Support</a></li>
            <li><a href="#" className="hover:text-[#f0436d] transition-colors">Delivery Details</a></li>
            <li><a href="#" className="hover:text-[#f0436d] transition-colors">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-[#f0436d] transition-colors">Privacy Policy</a></li>
          </ul>
        </div>

        
        <div>
          <h4 className="font-bold text-[#101828] mb-6 text-sm uppercase tracking-wider">Resources</h4>
          <ul className="space-y-4 text-gray-600 text-[15px]">
            <li><a href="#" className="hover:text-[#f0436d] transition-colors">Free eBooks</a></li>
            <li><a href="#" className="hover:text-[#f0436d] transition-colors">Development Tutorial</a></li>
            <li><a href="#" className="hover:text-[#f0436d] transition-colors">How to - Blog</a></li>
            <li><a href="#" className="hover:text-[#f0436d] transition-colors">Youtube Playlist</a></li>
          </ul>
        </div>

      </div>
    </footer>
  );
};

export default Footer;