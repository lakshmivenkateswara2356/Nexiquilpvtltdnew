import { useState } from "react";
import { motion } from "framer-motion";

import Navbar from "../../../features/home/components/Navebar";
import DeliveryStatus from "../../../features/home/components/DeliveryStatus";
import Proteengreen from "../../../Assets/Foodsectionimage/proteengreen.png";
import Pastagreen from "../../../Assets/Foodsectionimage/pastameal.png";
import BgImage from "../../../Assets/Foodsectionimage/backgroundhero.png";
import BottomMenu from "../../../../src/features/home/components/BottomMenu";

const menuItems = [
  { id: 1, name: "Protein Bowls", img: Proteengreen },
  { id: 2, name: "Salads", img: Pastagreen },
  { id: 3, name: "Healthy Mix", img: Pastagreen },
];

export default function HeroSection() {
  const [activeMenu, setActiveMenu] = useState(0);

  return (
    <section
      className="relative md:h-screen min-h-screen w-full bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: `url(${BgImage})` }}
    >
      <div className="relative z-10">
        <Navbar />

        {/* Main Layout */}
        <div
          className="
            grid
            md:grid-cols-2
            h-full
            items-center
            px-5
            md:px-10
            pt-8
            md:pt-0
          "
        >
          {/* LEFT TEXT */}
          <div className="text-center md:text-left">
            <p className="text-[12px] tracking-widest text-black mb-2 font-montserrat font-bold">
              FUEL YOUR FITNESS WITH
            </p>

            <h1
              className="
                text-[36px]
                sm:text-[42px]
                md:text-5xl
                font-extrabold
                text-black
                leading-tight
              "
            >
              CRAFTED <span className="text-orange-500">DAILY</span>
              <br />
              <span className="text-orange-500">WITH REAL</span>
              <br />
              INGREDIENTS
            </h1>

            <p
              className="
                mt-6
                text-black
                text-[14px]
                md:text-[16px]
                max-w-md
                font-montserrat
                font-[500]
                mx-auto
                md:mx-0
              "
            >
              Tailored Meal Plans Crafted By Nutrition Experts. Fresh,
              Balanced, And Delivered Daily — Designed To Match Your
              Lifestyle.
            </p>

            <button
              className="
                mt-8
                bg-orange-500
                text-white
                px-6
                py-3
                font-montserrat
                font-semibold
                rounded-full
                flex
                items-center
                gap-2
                shadow-lg
                hover:scale-105
                transition
                mx-auto
                md:mx-0
              "
            >
              View Subscription

              <span className="bg-white text-black rounded-full font-bold h-[27px] w-[27px] flex items-center justify-center">
                →
              </span>
            </button>
          </div>

          {/* RIGHT IMAGE + MENU */}
          <div
            className="
              relative
              flex
              flex-col
              items-center
              md:items-start
              justify-center
              md:justify-between
              mt-10
              md:mt-0
            "
          >
            {/* Plate Image */}
            <motion.img
              key={activeMenu}
              src={menuItems[activeMenu].img}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="
                relative
                w-[280px]
                h-[280px]
                sm:w-[340px]
                sm:h-[340px]
                md:w-[720px]
                md:h-[720px]
                mt-0
                md:mt-[50px]
                ml-0
                md:ml-[-80px]
                object-cover
                rounded-full
                right-0
                md:right-[30px]
                z-10
              "
            />

            {/* MOBILE MENU */}
            <div className="flex md:hidden gap-3 overflow-x-auto mt-6 pb-2 w-full scrollbar-hide">
              {menuItems.map((item, index) => (
                <div
                  key={item.id}
                  onClick={() => setActiveMenu(index)}
                  className="flex-shrink-0 cursor-pointer flex items-center gap-3 bg-[#FED39A] px-4 py-2 rounded-full shadow"
                >
                  <img
                    src={item.img}
                    className="w-10 h-10 rounded-full object-cover"
                    alt={item.name}
                  />

                  <div>
                    <p className="text-sm font-semibold">
                      New Winter
                    </p>

                    <p className="text-xs text-gray-500">
                      {item.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* DESKTOP MENU - UNCHANGED */}
            <div className="hidden md:flex lg:pt-[290px] absolute right-[-60px] flex-col gap-4">
              {menuItems.map((item, index) => (
                <div
                  key={item.id}
                  onClick={() => setActiveMenu(index)}
                  className="relative cursor-pointer flex items-center gap-3 bg-[#FED39A] px-4 py-2 rounded-full shadow"
                >
                  {activeMenu === index && (
                    <motion.div
                      layoutId="active-pill"
                      className="absolute inset-0 bg-[#FED39A] rounded-full"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 25,
                      }}
                    />
                  )}

                  <img
                    src={item.img}
                    className="w-10 h-10 rounded-full object-cover z-10"
                    alt={item.name}
                  />

                  <div className="z-10">
                    <p className="text-sm font-semibold">
                      New Winter
                    </p>

                    <p className="text-xs text-gray-500">
                      {item.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <DeliveryStatus />
        <BottomMenu />
      </div>
    </section>
  );
}

/*
Desktop Design:
✓ Preserved exactly as original

Mobile Improvements:
✓ Responsive heading
✓ Responsive image
✓ Horizontal menu
✓ Centered content
✓ No overflow issues
✓ Better spacing
✓ Matches provided mobile reference layout
*/