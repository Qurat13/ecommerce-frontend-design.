"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

// Import all images
import TechImg8 from "@/app/assets/assets/Image/tech/8.png";
import TechImg34 from "@/app/assets/assets/Image/tech/image 34.png";
import TechImg6 from "@/app/assets/assets/Image/tech/6.png";
import TechImg29 from "@/app/assets/assets/Image/tech/image 29.png";
import TechImg23 from "@/app/assets/assets/Image/tech/image 23.png";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const initialTime: TimeLeft = {
  days: 4,
  hours: 13,
  minutes: 34,
  seconds: 56,
};

export default function DealsSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(initialTime);

  // Countdown logic
  useEffect(() => {
    const endTime =
      Date.now() +
      (initialTime.days * 24 * 60 * 60 +
        initialTime.hours * 60 * 60 +
        initialTime.minutes * 60 +
        initialTime.seconds) *
        1000;

    const interval = setInterval(() => {
      const diff = endTime - Date.now();

      if (diff <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Update products array to include images
  const products = [
    { title: "Smart watches", discount: "-25%", image: TechImg8 },
    { title: "Laptops", discount: "-15%", image: TechImg34 },
    { title: "GoPro cameras", discount: "-40%", image: TechImg6 },
    { title: "Headphones", discount: "-25%", image: TechImg29 },
    { title: "Canon cameras", discount: "-25%", image: TechImg23 },
  ];

  const timeUnits = [
    { label: "Days", value: timeLeft.days.toString().padStart(2, "0") },
    { label: "Hour", value: timeLeft.hours.toString().padStart(2, "0") },
    { label: "Min", value: timeLeft.minutes.toString().padStart(2, "0") },
    { label: "Sec", value: timeLeft.seconds.toString().padStart(2, "0") },
  ];

  return (
    <section className="mx-auto w-[1140px] h-[200px] bg-white border border-gray-300 rounded-xl flex p-0 overflow-hidden">
      {/* Left side - Header with countdown */}
      <div className="w-[270px] flex flex-col justify-center border-r border-gray-300 px-4 pt-4">
        <div>
          <h2 className="text-[15px] font-bold text-gray-900 leading-tight">
            Deals and offers
          </h2>
          <p className="text-gray-500 text-[11px] mt-0.5">Hygiene equipments</p>

          {/* Separate countdown boxes */}
          <div className="flex gap-1.5 mt-3">
            {timeUnits.map((unit) => (
              <div
                key={unit.label}
                className="flex-1 min-w-[30px] h-[38px] bg-gray-900 text-white rounded-md flex flex-col items-center justify-center"
              >
                <span className="text-[12px] font-bold leading-none">
                  {unit.value}
                </span>
                <span className="text-[8px] text-gray-300 mt-0.5">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right side - All 5 product boxes */}
      <div className="flex flex-1">
        {products.map((p, index) => (
          <div
            key={p.title}
            className={`flex-1 w-[179px] h-full flex flex-col items-center justify-center relative ${
              index < products.length - 1
                ? "after:content-[''] after:absolute after:right-0 after:top-0 after:h-full after:w-[1px] after:bg-gray-300"
                : ""
            }`}
          >
            <article className="flex flex-col items-center justify-center text-center w-full px-2 py-4">
              <div className="h-[70px] flex items-center justify-center mb-2">
                <Image
                  src={p.image}
                  alt={p.title}
                  width={100}
                  height={100}
                  className="h-auto max-h-[90px] w-auto max-w-[70px] object-contain"
                  priority
                />
              </div>
              <div className="text-[14px] font-medium text-gray-800 mb-1.5">
                {p.title}
              </div>
              <div className="bg-red-50 text-red-500 text-[11px] font-semibold rounded-full px-3 py-1 border border-red-100">
                {p.discount}
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}