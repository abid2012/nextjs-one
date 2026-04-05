"use client";

import { useState } from "react";
import Link from "next/link";

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-3xl font-bold tracking-tight">
          <span className="text-[#4285F4]">G</span>
          <span className="text-[#EA4335]">o</span>
          <span className="text-[#FBBC05]">o</span>
          <span className="text-[#4285F4]">g</span>
          <span className="text-[#34A853]">l</span>
          <span className="text-[#EA4335]">e</span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <Link href="/" className="text-[#f0436d] border-b-2 border-[#f0436d] pb-1">
            Home
          </Link>
          <Link href="/about" className="hover:text-[#f0436d] transition">About</Link>
          <Link href="/services" className="hover:text-[#f0436d] transition">Services</Link>
          <Link href="/pricing" className="hover:text-[#f0436d] transition">Pricing</Link>
          <Link href="/blog" className="hover:text-[#f0436d] transition">Blog</Link>
          <Link href="/resources" className="hover:text-[#f0436d] transition">Resources</Link>
        </nav>

        {/* Button */}
        <div className="hidden md:block">
          <button className="bg-[#f0436d] text-white px-6 py-2.5 rounded-md font-semibold hover:bg-[#d93a5f] transition flex items-center gap-2">
            Schedule A Meeting <span>→</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-700 text-3xl focus:outline-none"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-lg px-6 py-6 space-y-4 animate-in slide-in-from-top-2 duration-200">
          <Link href="/" className="block text-[#f0436d] font-semibold" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/about" className="block text-gray-700" onClick={() => setMenuOpen(false)}>About</Link>
          <Link href="/services" className="block text-gray-700" onClick={() => setMenuOpen(false)}>Services</Link>
          <Link href="/pricing" className="block text-gray-700" onClick={() => setMenuOpen(false)}>Pricing</Link>
          <Link href="/blog" className="block text-gray-700" onClick={() => setMenuOpen(false)}>Blog</Link>
          <Link href="/resources" className="block text-gray-700" onClick={() => setMenuOpen(false)}>Resources</Link>
          <button className="w-full bg-[#f0436d] text-white py-3 rounded-md font-bold">
            Schedule A Meeting →
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;