import React from 'react';
import { Facebook, Twitter, Youtube, Linkedin, PinIcon as Pinterest } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4 lg:col-span-2">
            <h3 className="text-2xl font-black uppercase tracking-tighter flex items-center gap-2">
              <span className="text-primary">SIGNS</span>
              <span>FOR SAN DIEGO</span>
            </h3>
            <p className="text-gray-400 max-w-md">
              Building Inspiring Signs. Quality signs will help raise brand awareness, bring in more business, increase sales, and boost profits.
            </p>
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold rounded-full mt-4">
              Get a quote
            </Button>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#projects" className="hover:text-primary transition-colors">Projects</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-white transition-all"><Facebook size={20} /></a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-white transition-all"><Twitter size={20} /></a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-white transition-all"><Youtube size={20} /></a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary hover:text-white transition-all"><Linkedin size={20} /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mb-8">
          <h4 className="text-sm font-bold mb-4 text-white uppercase tracking-wider">Areas Served</h4>
          <p className="text-xs text-gray-400 leading-relaxed">
            Alpine CA, Aliso Viejo CA, Bonsall CA, Borrego Springs CA, Carlsbad CA, Chula Vista CA, Coronado CA, Dana Point CA, Del Mar CA, Encinitas CA, Escondido CA, Fairbanks Ranch CA, Fullerton CA, Glendale CA, Imperial Beach CA, Irwindale CA, Irvine CA, Julian CA, La Jolla CA, Lake San Marcos CA, Laguna Niguel CA, Laguna Hills CA, Manhattan Beach CA, Mount Laguna CA, National City CA, Oceanside CA, Pico Rivera CA, Poway CA, Rainbow CA, Ramona CA, Rancho Bernardo CA, Rancho Penasquitos CA, Rancho San Diego CA, Rancho Santa Fe CA, Riverside CA, San Clemente CA, San Diego CA, San Juan Capistrano CA, San Marcos CA, Solana Beach CA, Spring Valley CA, Valley Center CA, Vista CA
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>Copyright © {new Date().getFullYear()} – Signs For San Diego | All Rights Reserved</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}