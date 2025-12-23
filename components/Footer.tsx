"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaYoutube } from "react-icons/fa";
import { MdKeyboardArrowDown } from "react-icons/md";
import Logo from "@/app/assets/assets/Layout/Brand/image.png";
import AppStoreImg from "@/app/assets/assets/Layout/Misc/Group.png"; 
import GooglePlayImg from "@/app/assets/assets/Layout/Misc/market-button.png"; 
// 
import FlagImg from "@/app/assets/assets/Layout1/image/flags/GB@2x.png"; // آپ کی flag image کا path

const Footer = () => {
  const [flagError, setFlagError] = useState(false);

  return (
    <footer>
      {/* Newsletter Section - Gray Background */}
      <div className="bg-gray-100 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-10">
          <div className="text-center">
            <h2 className="text-lg font-semibold mb-2">Subscribe on our newsletter</h2>
            <p className="mb-4 text-gray-600 max-w-lg mx-auto">
              Get daily news on upcoming offers from many suppliers all over the world
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Email"
                className="w-full sm:w-auto flex-1 px-4 py-2.5 border border-gray-300 rounded-sm outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 text-white font-medium rounded-sm hover:bg-blue-700 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer - White Background */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-8">
             {/* Brand Section - Takes 2 columns */}
            <div className="space-y-3 lg:col-span-2">
              <div className="flex items-center gap-2">
                <Image src={Logo} alt="Brand" 
                className="h-10 w-auto"
                 priority />
             </div>
           
              <p className="text-gray-600 text-sm max-w-xs">
                Best information about the company gies here but now lorem ipsum is
              </p>
              <div className="flex gap-3 mt-2">
                <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors text-gray-600">
                  <FaFacebookF size={16} />
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-blue-400 hover:text-white transition-colors text-gray-600">
                  <FaTwitter size={16} />
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-blue-700 hover:text-white transition-colors text-gray-600">
                  <FaLinkedinIn size={16} />
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-colors text-gray-600">
                  <FaInstagram size={16} />
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors text-gray-600">
                  <FaYoutube size={16} />
                </a>
              </div>
            </div>

            {/* About */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900 text-sm">About</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="text-gray-600 hover:text-gray-800 transition-colors">About Us</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Find store</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Categories</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Blogs</Link></li>
              </ul>
            </div>

            {/* Partnership */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900 text-sm">Partnership</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="text-gray-600 hover:text-gray-800 transition-colors">About Us</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Find store</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Categories</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Blogs</Link></li>
              </ul>
            </div>

            {/* Information */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900 text-sm">Information</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Help Center</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Money Refund</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Shipping</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Contact us</Link></li>
              </ul>
            </div>

            {/* For users */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900 text-sm">For users</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Login</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Register</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-gray-800 transition-colors">Settings</Link></li>
                <li><Link href="#" className="text-gray-600 hover:text-gray-800 transition-colors">My Orders</Link></li>
              </ul>
            </div>

            {/* Get App - Now in its own column */}
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-900 text-sm">Get app</h3>
              <div className="flex flex-col gap-3">
                {/* App Store Button with Image */}
                <Link href="#" className="block">
                  <div className="h-10">
                    <Image 
                      src={AppStoreImg} 
                      alt="App Store"
                      width={80}
                      height={30}
                      className="h-full w-auto object-contain"
                    />
                  </div>
                </Link>
                
                {/* Google Play Button with Image */}
                <Link href="#" className="block">
                  <div className="h-10">
                    <Image 
                      src={GooglePlayImg} 
                      alt="Google Play"
                      width={80}
                      height={30}
                      className="h-full w-auto object-contain"
                    />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar - Gray Background */}
      <div className="bg-gray-100 text-gray-600 text-sm border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row justify-between items-center">
          <span>© 2023 Ecommerce.</span>
          
          {/* Language Selector with Flag */}
          <div className="flex items-center gap-2 mt-2 sm:mt-0 relative group cursor-pointer">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded hover:bg-gray-200 transition-colors">
              {/* Local Flag Image */}
              {flagError ? (
                <div className="w-5 h-3.5 bg-blue-500 rounded-sm"></div>
              ) : (
                <Image 
                  src={FlagImg} 
                  alt="English" 
                  width={20}
                  height={14}
                  className="w-5 h-3.5 object-cover rounded-sm"
                  onError={() => setFlagError(true)}
                />
              )}
              <span>English</span>
              <MdKeyboardArrowDown className="text-gray-500" size={18} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;