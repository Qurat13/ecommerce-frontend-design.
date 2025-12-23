"use client";

import Image from "next/image";

// Import images - آپ کو اپنی تصاویر کی فائلز کو درست کرنا ہوگا
import ElectronicsImg from "@/app/assets/assets/Image/backgrounds/Group 969.png"; // یا کوئی اور electronics والی تصویر
import ChairImg from "@/app/assets/assets/Image/interior/1.png"; // Soft chairs
import MixerImg from "@/app/assets/assets/Image/interior/6.png"; // Kitchen mixer
import SofaImg from "@/app/assets/assets/Image/interior/image 93.png"; // Sofa & chair
import BlenderImg from "@/app/assets/assets/Image/interior/3.png"; // Blenders
import DishImg from "@/app/assets/assets/Image/interior/9.png"; // Kitchen dishes
import WatchImg from "@/app/assets/assets/Image/interior/8.png"; // Smart watches
import CoffeeMakerImg from "@/app/assets/assets/Image/interior/7.png"; // Coffee maker

const products = [
  { title: "Soft chairs", price: "From USD 19", image: ChairImg },
  { title: "Kitchen mixer", price: "From USD 100", image: MixerImg },
  { title: "Sofa & chair", price: "From USD 19", image: SofaImg },
  { title: "Blenders", price: "From USD 39", image: BlenderImg },
  { title: "Kitchen dishes", price: "From USD 19", image: DishImg },
  { title: "Smart watches", price: "From USD 19", image: WatchImg },
  { title: "Coffee maker", price: "From USD 10", image: CoffeeMakerImg },
  { title: "Another product", price: "From USD 25", image: ChairImg }, // آٹھویں پروڈکٹ
];

export default function ElectronicsSection() {
  return (
    <section className="mx-auto mt-6 w-[1140px] h-[240px] bg-white border border-gray-300 rounded-xl flex p-0 overflow-hidden">
      {/* Left side - Big image section */}
      <div className="w-[250px] h-full relative">
        {/* Text content at top left corner */}
        <div className="absolute top-4 left-4 z-10">
          <h2 className="text-[22px] font-bold text-gray-900">Home and <br />outdoor</h2>
          <button className="mt-3 text-gray-700 hover:text-gray-900 text-[14px] font-medium bg-white px-3 py-2 rounded-md shadow-sm hover:shadow-md transition-shadow">
            Source now
          </button>
        </div>
        
        {/* Big background image */}
        <div className="absolute right-0 bottom-0 w-[270px] h-[240px]">
          <Image
            src={ElectronicsImg}
            alt="Home and outdoor"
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
            
            {/* Product image at bottom right inside each product box */}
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