// app/extra-services/page.tsx
"use client";

import Image from "next/image";
import { Search, Settings, Truck, Eye } from "lucide-react";

// Import DIFFERENT images for each service from your folder
import Image1 from "@/app/assets/assets/Image/backgrounds/Mask group.png"; // For first service
import Image2 from "@/app/assets/assets/Image/backgrounds/Mask group (1).png"; // For second service
import Image3 from "@/app/assets/assets/Image/backgrounds/image 106.png"; // For third service
import Image4 from "@/app/assets/assets/Image/backgrounds/image 107.png"; // For fourth service

export default function ExtraServicesPage() {
  const services = [
    {
      title: "Source from Industry Hubs",
      icon: <Search className="h-5 w-5 text-white" />,
      image: Image1 // First image
    },
    {
      title: "Customize Your Products",
      icon: <Settings className="h-5 w-5 text-white" />,
      image: Image2 // Second image
    },
    {
      title: "Fast, reliable shipping by ocean or air",
      icon: <Truck className="h-5 w-5 text-white" />,
      image: Image3 // Third image
    },
    {
      title: "Product monitoring and inspection",
      icon: <Eye className="h-5 w-5 text-white" />,
      image: Image4 // Fourth image
    }
  ];

  return (
    <div className="w-[1140px] mx-auto">
      {/* Main Container */}
      <div className="w-[1140px] mx-auto">
        {/* Page Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-8">Our extra services</h1>

        {/* Services Grid */}
        <div className="flex gap-4">
          {services.map((service, index) => (
            <div key={index} className="flex-shrink-0">
              {/* Card Container: 280x200 */}
              <div className="w-[275px] h-[200px] border border-gray-300 rounded-sm overflow-hidden relative">
                
                {/* Image Section: 280x120 - USING DIFFERENT IMAGE FOR EACH */}
                <div className="relative w-[280px] h-[120px]">
                  <Image
                    src={service.image} // Different image for each service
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
                <div className="absolute top-[104px] right-4">
                  {/* Blue Circle with Icon */}
                  <div className="w-9 h-9 bg-blue-300 rounded-full flex items-center justify-center shadow-md">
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