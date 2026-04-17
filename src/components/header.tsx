"use client";

import React, { useState, useEffect } from 'react';
import { Phone, Search, Menu, X, Facebook, Youtube, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '#' },
    { name: 'ABOUT', href: '#about' },
    { name: 'SERVICES', href: '#services' },
    { name: 'PRODUCTS', href: '#products' },
    { name: 'PROJECTS', href: '#projects' },
    { name: 'POSTS', href: '#posts' },
    { name: 'CONTACT US', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col">
      {/* Top Bar */}
      <div className="bg-secondary text-secondary-foreground py-2 px-4 md:px-8 text-sm hidden md:flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <span className="font-semibold">Signs for San Diego</span>
          <div className="flex items-center space-x-3">
            <a href="#" className="hover:text-primary transition-colors"><Facebook size={16} /></a>
            <a href="#" className="hover:text-primary transition-colors"><Youtube size={16} /></a>
            <a href="#" className="hover:text-primary transition-colors"><Linkedin size={16} /></a>
          </div>
        </div>
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2 bg-white/10 rounded-full px-3 py-1">
            <Search size={14} />
            <input 
              type="text" 
              placeholder="Search..." 
              className="bg-transparent border-none outline-none text-sm w-32 placeholder:text-gray-400"
            />
          </div>
          <a href="tel:760-840-1350" className="flex items-center space-x-2 font-bold hover:text-primary transition-colors">
            <Phone size={16} className="text-primary" />
            <span>760-840-1350</span>
          </a>
        </div>
      </div>

      {/* Main Nav */}
      <div className={cn(
        "bg-background/95 backdrop-blur-md border-b transition-all duration-300 px-4 md:px-8 py-4 flex justify-between items-center",
        isScrolled ? "shadow-md py-3" : ""
      )}>
        <div className="flex items-center">
          <a href="#" className="text-2xl md:text-3xl font-black tracking-tighter uppercase flex items-center gap-2">
            <span className="text-primary">SIGNS</span>
            <span>FOR SAN DIEGO</span>
          </a>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-bold hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <Button className="bg-primary hover:bg-primary/90 text-white font-bold rounded-full px-6">
            Call Now
          </Button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-background border-b shadow-lg absolute top-full left-0 right-0 flex flex-col p-4 space-y-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-lg font-bold hover:text-primary transition-colors py-2 border-b border-border/50"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a href="tel:760-840-1350" className="flex items-center space-x-2 font-bold text-lg py-2">
            <Phone size={20} className="text-primary" />
            <span>760-840-1350</span>
          </a>
          <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold rounded-full">
            Call Now
          </Button>
        </div>
      )}
    </header>
  );
}