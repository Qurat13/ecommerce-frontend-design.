"use client";

import Image from "next/image";

// Import images - آپ کو اپنی تصاویر کی فائلز کو درست کرنا ہوگا
import ElectronicsImg from "@/app/assets/assets/Image/backgrounds/image 98.png"; // یا کوئی اور electronics والی تصویر
import WatchImg1 from "@/app/assets/assets/Image/tech/8.png"; // Smart watches
import CameraImg from "@/app/assets/assets/Image/tech/6.png"; // Cameras
import HeadphonesImg from "@/app/assets/assets/Image/tech/image 86.png"; // Headphones
import WatchImg2 from "@/app/assets/assets/Image/tech/image 33.png"; // Smart watches (دوسرا)
import GamingSetImg from "@/app/assets/assets/Image/tech/image 29.png"; // Gaming set
import LaptopImg from "@/app/assets/assets/Image/tech/image 34.png"; // Laptops & PC
import SmartphoneImg from "@/app/assets/assets/Image/tech/image 32.png"; // Smartphones
import KettleImg from "@/app/assets/assets/Image/tech/image 85.png"; // Electric kettle

const products = [
  { title: "Smart watches", price: "From USD 19", image: WatchImg1 },
  { title: "Cameras", price: "From USD 89", image: CameraImg },
  { title: "Headphones", price: "From USD 10", image: HeadphonesImg },
  { title: "Smart Phones", price: "From USD 90", image: WatchImg2 },
  { title: "Gaming set", price: "From USD 35", image: GamingSetImg },
  { title: "Laptops & PC", price: "From USD 340", image: LaptopImg },
  { title: "Smartphones", price: "From USD 19", image: SmartphoneImg },
  { title: "Electric kettle", price: "From USD 240", image: KettleImg },
];

export default function ElectronicsSection() {
  return (
    <section className="mx-auto mt-6 w-[1140px] h-[240px] bg-white border border-gray-300 rounded-xl flex p-0 overflow-hidden">
      {/* Left side - Big image section */}
      <div className="w-[250px] h-full relative">
        {/* Text content at top left corner */}
        <div className="absolute top-4 left-4 z-10">
          <h2 className="text-[22px] font-bold text-gray-900">Consumer <br />electronics and <br />gadgets</h2>
          <button className="mt-3 text-gray-700 hover:text-gray-900 text-[14px] font-medium bg-white px-3 py-2 rounded-md shadow-sm hover:shadow-md transition-shadow">
            Source now
          </button>
        </div>
        
        {/* Big background image */}
        <div className="absolute right-0 bottom-0 w-[270px] h-[240px]">
          <Image
            src={ElectronicsImg}
            alt="Consumer electronics and gadgets"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* Right side - 4 columns, 2 rows grid */}
      <div className="flex-1 grid grid-cols-4 grid-rows-2 gap-0">
        {products.map((product, index) => (
          <div
            key={`${product.title}-${index}`}
            className={`flex flex-col justify-start p-4 relative ${
              index < 4 ? 'border-b border-gray-300' : ''
            } ${
              index % 4 !== 3 ? 'border-r border-gray-300' : ''
            }`}
          >
            {/* Product text at top left inside each product box */}
            <div className="absolute top-4 left-4">
              <h3 className="text-[13px] font-medium text-gray-800">
                {product.title}
              </h3>
              <p className="text-[11px] text-gray-500 mt-1">{product.price}</p>
            </div>
            
            {/* Product image at bottom right inside each product box - BADHI HUI */}
            <div className="absolute bottom-2 right-2 w-[80px] h-[80px] flex items-center justify-center">
              <Image
                src={product.image}
                alt={product.title}
                width={70}
                height={70}
                className="max-h-[70px] max-w-[70px] object-contain"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}