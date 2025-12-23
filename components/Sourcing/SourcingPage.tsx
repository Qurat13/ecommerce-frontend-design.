// app/recommended/page.tsx
"use client";

import Image from "next/image";

// Import your specific product images
import Product1Img from "@/app/assets/assets/Layout/alibaba/Image/cloth/Bitmap.png"; // tshirt
import Product2Img from "@/app/assets/assets/Layout/alibaba/Image/cloth/Bitmap (2).png"; // shorts
import Product3Img from "@/app/assets/assets/Layout/alibaba/Image/cloth/image 30.png"; // coat suit
import Product4Img from "@/app/assets/assets/Layout/alibaba/Image/cloth/image 26.png"; // bagpack
import Product5Img from "@/app/assets/assets/Layout/alibaba/Image/cloth/image 24.png"; // wallet
import Product6Img from "@/app/assets/assets/Layout/alibaba/Image/tech/image 85.png"; // electric (camera)
import Product7Img from "@/app/assets/assets/Layout/alibaba/Image/tech/image 86.png"; // headphone
import Product8Img from "@/app/assets/assets/Layout/alibaba/Image/cloth/2 1.png"; // smartwatch
// Reusing images for last 2 items as per your list
import Product9Img from "@/app/assets/assets/Layout/alibaba/Image/interior/image 90.png"; // wallet (blue)
import Product10Img from "@/app/assets/assets/Layout/alibaba/Image/cloth/image 26.png"; // bagpack (jeans bag)

export default function RecommendedItemsPage() {
  const recommendedItems = [
    {
      id: 1,
      name: "T-shirts with multiple colors, for men",
      price: 10.30,
      image: Product1Img,
    },
      {
      id: 2,
      name: "Brown winter coat medium size",
      price: 12.50,
      image: Product8Img,
    },
    {
      id: 3,
      name: "Jeans shorts for men blue color",
      price: 10.30,
      image: Product3Img,
    },
  
    {
      id: 4,
      name: "Jeans bag for travel for men",
      price: 34.00,
      image: Product5Img,
    },
    {
      id: 5,
      name: "Leather wallet",
      price: 99.00,
      image: Product4Img,
    },
    {
      id: 6,
      name: "Canon camera black, 100x zoom",
      price: 9.99,
      image: Product2Img,
    },
    {
      id: 7,
      name: "Headset for gaming with mic",
      price: 8.99,
      image: Product7Img,
    },
    {
      id: 8,
      name: "Smartwatch silver color modern",
      price: 10.30,
      image: Product4Img,
    },
    {
      id: 9,
      name: "Blue wallet for men leather material",
      price: 10.30,
      image: Product9Img,
    },
    {
      id: 10,
      name: "Jeans bag for travel for men",
      price: 80.95,
      image: Product6Img,
    }
  ];

  return (
    <div className="min-h-screen mt-10">
      {/* Page Title */}
      <div className="w-[1140px] mx-auto mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Recommended items</h1>
      </div>

      {/* Products Grid - Fixed 1140px width with gray borders */}
      <div className="w-[1140px] mx-auto">
        <div className="grid grid-cols-5 gap-6">
          {recommendedItems.map((item) => (
            <div 
              key={item.id}
              className="bg-white border border-gray-200 rounded-md overflow-hidden shadow-sm"
            >
              {/* Product Image Container with fixed height */}
              <div className="relative w-full h-[200px]">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-contain p-2"
                  sizes="(max-width: 1140px) 20vw, 1140px"
                />
              </div>
              
              {/* Product Details with padding */}
              <div className="p-3 border-t border-gray-100">
                {/* Price */}
                <div className="mb-1">
                  <span className="text-lg text-gray-900">
                    ${item.price.toFixed(2)}
                  </span>
                </div>
                
                {/* Product Name */}
                <h3 className="text-sm text-gray-400 leading-tight">
                  {item.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}