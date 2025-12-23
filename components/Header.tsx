// components/Header.tsx
"use client";

import { ShoppingBag, Search, User, Menu } from 'lucide-react';
import Image from 'next/image';
import SupplierBgImg from "@/app/assets/assets/Image/backgrounds/Group 982.png";
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="relative bg-gradient-to-r from-blue-900 to-indigo-900 text-white overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0 opacity-10">
          <Image
            src={SupplierBgImg}
            alt="Background pattern"
            fill
            className="object-cover"
            priority
          />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <ShoppingBag className="h-10 w-10 text-white" />
              <div>
                <h1 className="text-2xl font-bold">ShopNow</h1>
                <p className="text-sm text-blue-200">Premium Products</p>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="hover:text-blue-300 font-medium transition-colors">Home</a>
              <a href="#" className="hover:text-blue-300 font-medium transition-colors">Men</a>
              <a href="#" className="hover:text-blue-300 font-medium transition-colors">Women</a>
              <a href="#" className="hover:text-blue-300 font-medium transition-colors">Electronics</a>
              <a href="#" className="hover:text-blue-300 font-medium transition-colors">Accessories</a>
            </nav>
            
            {/* Icons */}
            <div className="flex items-center space-x-6">
              <button className="hidden md:block hover:text-blue-300 transition-colors">
                <Search className="h-6 w-6" />
              </button>
              <button className="relative hover:text-blue-300 transition-colors">
                <ShoppingBag className="h-6 w-6" />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  3
                </span>
              </button>
              <button className="hover:text-blue-300 transition-colors">
                <User className="h-6 w-6" />
              </button>
              <button 
                className="md:hidden hover:text-blue-300 transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
          
          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-6 pb-4 border-t border-blue-800 pt-4">
              <div className="flex flex-col space-y-4">
                <a href="#" className="hover:text-blue-300 font-medium py-2">Home</a>
                <a href="#" className="hover:text-blue-300 font-medium py-2">Men</a>
                <a href="#" className="hover:text-blue-300 font-medium py-2">Women</a>
                <a href="#" className="hover:text-blue-300 font-medium py-2">Electronics</a>
                <a href="#" className="hover:text-blue-300 font-medium py-2">Accessories</a>
                <div className="pt-4">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search products..."
                      className="w-full bg-blue-800 border border-blue-700 rounded-lg px-4 py-2 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <Search className="absolute right-3 top-2.5 h-5 w-5 text-blue-300" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}