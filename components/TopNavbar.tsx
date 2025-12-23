"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Logo from "@/app/assets/assets/Layout/Brand/logo-colored.png";

import {
  MdPerson,
  MdChatBubble,
  MdFavorite,
  MdShoppingCart,
  MdKeyboardArrowDown,
  MdSearch,
} from "react-icons/md";

const TopNavbar = () => {
  const [category, setCategory] = useState("All category");

  const categories = [
    "All category",
    "Automobiles",
    "Clothes and wear",
    "Home interiors",
    "Computer and tech",
  ];

  return (
    <nav className="w-full bg-white border-b border-gray-300">
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center">

        {/* Logo */}
        <Link href="/" className="flex items-center min-w-[150px]">
          <Image src={Logo} alt="Brand" className="h-8 w-auto" priority />
        </Link>

        {/* Search bar */}
        <div className="flex flex-1 max-w-[640px] ml-8 h-[44px] rounded-sm border-2 border-blue-500 overflow-hidden">
          {/* Search Icon */}
          <div className="flex items-center justify-center pl-3 pr-0 text-gray-500">
            <MdSearch size={20} />
          </div>

          <input
            type="text"
            placeholder="Search"
            className="flex-1 px-3 text-sm text-gray-700 placeholder-gray-400 outline-none"
          />

          {/* Category Dropdown */}
          <div className="relative flex items-center border-l border-blue-500">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="appearance-none h-full pl-3 pr-8 text-sm text-gray-700 bg-white outline-none cursor-pointer min-w-[140px]"
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <MdKeyboardArrowDown className="absolute right-2 text-gray-500 text-lg pointer-events-none" />
          </div>

          <button className="px-6 h-full bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors">
            Search
          </button>
        </div>

        {/* Right icons - UPDATED FOR CLOSER SPACING */}
        <div className="hidden md:flex items-center ml-auto gap-4 text-gray-500">
          <NavIcon href="/profile" icon={<MdPerson size={20} />} label="Profile" />
          <NavIcon href="/messages" icon={<MdChatBubble size={20} />} label="Message" />
          <NavIcon href="/orders" icon={<MdFavorite size={20} />} label="Orders" />
          <NavIcon href="/cart" icon={<MdShoppingCart size={20} />} label="My cart" />
        </div>
      </div>
    </nav>
  );
};

export default TopNavbar;

function NavIcon({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="flex flex-col items-center gap-0.5 text-[11px] hover:text-gray-700 min-w-[60px]"
    >
      {icon}
      <span className="whitespace-nowrap">{label}</span>
    </Link>
  );
}