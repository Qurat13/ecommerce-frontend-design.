"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MdKeyboardArrowDown } from "react-icons/md";
import FlagImg from "@/app/assets/assets/Layout1/image/flags/GB@2x.png";

const BottomNavbar = () => {
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <nav className="w-full bg-white border-b border-gray-300">
      {/* upar ka main bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[48px] sm:h-[56px] flex items-center justify-between text-xs sm:text-sm">
        {/* Left side items */}
        <div className="flex items-center gap-3 sm:gap-5 overflow-x-auto scrollbar-none">
          <button className="flex items-center gap-1 font-semibold text-gray-800 whitespace-nowrap">
            <span className="text-lg sm:text-xl">☰</span>
            <span>All category</span>
          </button>

          <Link href="#" className="text-gray-600 hover:text-gray-900 whitespace-nowrap">
            Hot offers
          </Link>
          <Link href="#" className="text-gray-600 hover:text-gray-900 whitespace-nowrap">
            Gift boxes
          </Link>
          <Link href="#" className="text-gray-600 hover:text-gray-900 whitespace-nowrap">
            Projects
          </Link>
          <Link href="#" className="text-gray-600 hover:text-gray-900 whitespace-nowrap">
            Menu item
          </Link>

          {/* Help + dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setHelpOpen((prev) => !prev)}
              className="flex items-center gap-1 text-gray-600 hover:text-gray-900 whitespace-nowrap"
            >
              <span>Help</span>
              <MdKeyboardArrowDown className={`text-lg transition-transform ${helpOpen ? "rotate-180" : ""}`} />
            </button>

            {/* dropdown menu */}
            <div
              className={`absolute left-0 mt-2 w-40 rounded-md border bg-white shadow-md text-xs sm:text-sm z-20 ${
                helpOpen ? "block" : "hidden"
              }`}
            >
              <ul className="py-1">
                <li className="px-3 py-1.5 hover:bg-gray-100 cursor-pointer">Help Center</li>
                <li className="px-3 py-1.5 hover:bg-gray-100 cursor-pointer">Support</li>
                <li className="px-3 py-1.5 hover:bg-gray-100 cursor-pointer">FAQs</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right side items */}
        <div className="flex items-center gap-3 sm:gap-4 text-gray-600">
          <button className="hidden md:flex hover:text-gray-900 items-center gap-1">
            <span>English, USD</span>
            <span className="text-lg">▾</span>
          </button>

          <button className="flex items-center gap-1 hover:text-gray-900">
            <span>Ship to</span>
            <Image
              src={FlagImg}
              alt="Country flag"
              width={20}
              height={14}
              className="w-5 h-3.5 object-cover rounded-sm"
            />
            <span className="text-lg">▾</span>
          </button>
        </div>
      </div>

      {/* neeche gray line */}
      <div className="w-full border-t border-gray-300" />
    </nav>
  );
};

export default BottomNavbar;
