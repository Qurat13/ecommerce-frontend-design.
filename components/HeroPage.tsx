import { ChevronRight, ChevronDown, User } from "lucide-react";
import bannerImage from "@/app/assets/assets/Image/backgrounds/Banner-board-8.png";

export default function Heropage() {
  return (
    <section className="mb-12">
      <div className="w-[1140px] h-[360px] mx-auto flex rounded-lg overflow-hidden shadow-md bg-white">

        {/* LEFT SIDEBAR */}
        <div className="w-[250px] h-full border-0 flex items-center">
          <div className="px-4 space-y-2 w-full">
            {[
              "Automobiles",
              "Clothes and wear",
              "Home interiors",
              "Computer and tech",
              "Tools, equipments",
              "Sports and outdoor",
              "Animal and pets",
              "Machinery tools",
            ].map((item, i) => (
              <a
                key={i}
                href="#"
                className={`block py-1.5 text-sm ${
                  i === 0
                    ? "text-gray-600 font-semibold bg-blue-100 px-2 rounded"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                {item}
              </a>
            ))}
            <a className="flex items-center text-sm text-gray-600 hover:text-blue-600">
              More category <ChevronDown size={14} className="ml-1" />
            </a>
          </div>
        </div>

        {/* ================= MIDDLE COLUMN ================= */}
        <div className="w-[665px] h-full flex items-center justify-center bg-white">

          {/* ACTUAL BANNER (BACKGROUND IMAGE) */}
          <div
            className="w-full h-[340px] px-10 flex items-center"
            style={{
              backgroundImage: `url(${bannerImage.src})`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center right",
              backgroundSize: "",
            }}
          >
            {/* TEXT */}
            <div className="max-w-[260px]">
              <p className="text-gray-700 text-sm mb-1">
                Latest trending
              </p>
              <h1 className="text-2xl font-bold text-gray-900 mb-4">
                Electronic items
              </h1>
              <button className="bg-white text-gray-800 px-5 py-2 rounded font-medium text-sm hover:bg-gray-100 flex items-center gap-1">
                Learn more <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

{/* ================= RIGHT COLUMN ================= */}
        <div className="w-[200px] h-full flex flex-col justify-between px-2 py-2 gap-2">

  {/* Top box */}
<div className="h-[150px] bg-blue-100 border border-blue-200 p-4 rounded shadow-sm flex flex-col">

  {/* User info */}
  <div className="flex items-center gap-2">
    <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow">
      <User size={18} className="text-blue-600" />
    </div>
    <div>
      <h4 className="font-bold text-gray-900 text-sm">
        Hi, user
      </h4>
      <p className="text-gray-600 text-xs">
        let’s get started
      </p>
    </div>
  </div>

  {/* Buttons */}
  <div className="space-y-2 mt-5">
    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-1.5 rounded font-semibold text-sm">
      Join now
    </button>
    <button className="w-full border border-blue-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 py-1.5 rounded font-semibold text-sm bg-white">
      Log in
    </button>
  </div>
</div>

          {/* Middle box */}
          <div className="h-[95px] bg-orange-500 text-white p-4 rounded shadow-sm">
            <h4 className="font-bold text-sm mb-1">
              Get US $10 off
            </h4>
            <p className="text-xs">
              with a new supplier
            </p>
          </div>

          {/* Bottom box */}
          <div className="h-[95px] bg-teal-500 text-white p-4 rounded shadow-sm">
            <h4 className="font-bold text-sm mb-1">
              Send quotes
            </h4>
            <p className="text-xs">
              with supplier preferences
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
