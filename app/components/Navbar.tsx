'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-b from-[#0a142e] to-[#152340] text-white py-4 px-6 shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2">
          {/* VeriTag official logo - do not modify */}
          <Link href="/" className="flex items-center">
            <Image 
              src="/logo.svg" 
              alt="VeriTag Logo" 
              width={200} 
              height={70}
              priority
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8">
          <Link href="#hero" className="hover:text-[#60a5fa] transition-colors">Home</Link>
          <Link href="#about" className="hover:text-[#60a5fa] transition-colors">About</Link>
          <Link href="#how-it-works" className="hover:text-[#60a5fa] transition-colors">How It Works</Link>
          <Link href="#services" className="hover:text-[#60a5fa] transition-colors">Services</Link>
          <Link href="#industries" className="hover:text-[#60a5fa] transition-colors">Industries</Link>
          <Link href="#benefits" className="hover:text-[#60a5fa] transition-colors">Benefits</Link>
          <Link href="#contact" className="hover:text-[#60a5fa] transition-colors">Contact</Link>
        </div>

        {/* Mobile menu button */}
        <button 
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden mt-4 pb-4">
          <div className="flex flex-col space-y-3 px-4">
            <Link href="#hero" className="hover:text-[#60a5fa] transition-colors py-2" onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="#about" className="hover:text-[#60a5fa] transition-colors py-2" onClick={() => setIsOpen(false)}>About</Link>
            <Link href="#how-it-works" className="hover:text-[#60a5fa] transition-colors py-2" onClick={() => setIsOpen(false)}>How It Works</Link>
            <Link href="#services" className="hover:text-[#60a5fa] transition-colors py-2" onClick={() => setIsOpen(false)}>Services</Link>
            <Link href="#industries" className="hover:text-[#60a5fa] transition-colors py-2" onClick={() => setIsOpen(false)}>Industries</Link>
            <Link href="#benefits" className="hover:text-[#60a5fa] transition-colors py-2" onClick={() => setIsOpen(false)}>Benefits</Link>
            <Link href="#contact" className="hover:text-[#60a5fa] transition-colors py-2" onClick={() => setIsOpen(false)}>Contact</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;