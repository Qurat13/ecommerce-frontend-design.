// app/extra-services/page.tsx
"use client";

import Image from "next/image";
import { Search, Settings, Truck, Eye } from "lucide-react";

// Import your image
import ServiceImg from "@/app/assets/assets/Image/backgrounds/image 106.png";

export default function ExtraServicesPage() {
  const services = [
    {
      title: "Source from Industry Hubs",
      icon: <Search className="h-5 w-5 text-white" />
    },
    {
      title: "Customize Your Products",
      icon: <Settings className="h-5 w-5 text-white" />
    },
    {
      title: "Fast, reliable shipping by ocean or air",
      icon: <Truck className="h-5 w-5 text-white" />
    },
    {
      title: "Product monitoring and inspection",
      icon: <Eye className="h-5 w-5 text-white" />
    }
  ];

  return (
    <div className="min-h-screen bg-white p-8">
      {/* Main Container */}
      <div className="w-[1140px] mx-auto">
        {/* Page Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-8">Our extra services</h1>

        {/* Services Grid */}
        <div className="flex gap-4">
          {services.map((service, index) => (
            <div key={index} className="flex-shrink-0">
              {/* Card Container: 280x200 */}
              <div className="w-[280px] h-[200px] border border-gray-300 rounded-sm overflow-hidden relative">
                
                {/* Image Section: 280x120 */}
                <div className="relative w-[280px] h-[120px] bg-gray-50">
                  <Image
                    src={ServiceImg}
                    alt={service.title}
                    fill
                    className="object-cover"
                    sizes="280px"
                  />
                </div>
                
                {/* Text Section: 280x80 */}
                <div className="w-[280px] h-[80px] p-4">
                  <p className="text-[13px] text-gray-700 leading-[1.4]">
                    {service.title}
                  </p>
                </div>
                
                {/* ICONS - EXACTLY LIKE SCREENSHOT */}
                {/* First box: Search icon, Others: Different icons */}
                <div className="absolute top-[104px] right-4">
                  {/* Blue Circle with Icon */}
                  <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center shadow-md">
                    {service.icon}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}