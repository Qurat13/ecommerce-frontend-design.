"use client";

import { useState } from "react";
import Image from "next/image";

// Import image from your folder structure
import SupplierBgImg from "@/app/assets/assets/Image/backgrounds/Group 982.png";

export default function SupplierRequestSection() {
  const [formData, setFormData] = useState({
    item: "",
    details: "",
    quantity: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Inquiry sent successfully!");
  };

  return (
    <section className="mx-auto mt-8 w-[1140px] h-[370px] rounded-xl p-0 shadow-lg relative overflow-hidden">
      {/* Full background image */}
      <div className="absolute inset-0">
        <Image
          src={SupplierBgImg}
          alt="Supplier Background"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay on left side for text */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue via-blue/30 to-transparent"></div>
      </div>

      {/* Text content on left side */}
      <div className="absolute left-10 top-10 text-white max-w-[560px]">
        <h1 className="text-[28px] font-bold mb-4 leading-tight">
          An easy way to send requests to all suppliers
        </h1>
        <p className="text-xl opacity-90">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt.
        </p>
      </div>

      {/* Form box on right side */}
      <div className="absolute right-6 top-9 w-[440px] bg-white rounded-xl p-5 shadow-2xl">
        <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-900">Send quote to suppliers</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* What item you need? */}
          <div>
            <input
              type="text"
              name="item"
              value={formData.item}
              onChange={handleChange}
              placeholder="What item you need?"
              className="w-full bg-white px-3 py-2 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              required
            />
          </div>

          {/* Type more details */}
          <div>
            <textarea
              name="details"
              value={formData.details}
              onChange={handleChange}
              placeholder="Type more details"
              rows={2}
              className="w-full bg-white px-3 py-2 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-sm"
              required
            />
          </div>

          {/* Quantity Pcs - Very compact */}
          <div className="flex items-center space-x-2">
            <div className="w-32">
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="Quantity"
                min="0"
                className="w-full bg-white px-3 py-2 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                required
              />
            </div>
            {/* Gray Pcs box */}
            <div className="w-14">
              <div className="bg-gray-100 text-gray-700 font-medium text-xs px-2 py-2 rounded-lg border border-gray-300 text-center">
                Pcs
              </div>
            </div>
          </div>

          {/* Small Send inquiry button */}
          <div className="pt-1">
            <button
              type="submit"
              className="w-30 bg-blue-600 text-white font-medium text-sm py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-300 shadow hover:shadow-md"
            >
              Send inquiry
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}