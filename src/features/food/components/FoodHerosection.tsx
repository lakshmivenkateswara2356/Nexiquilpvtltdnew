import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../../../features/home/components/Navebar";
import DeliveryStatus from "../../../features/home/components/DeliveryStatus";
import Proteengreen from "../../../Assets/Foodsectionimage/proteengreen.png";
import Pastagreen from "../../../Assets/Foodsectionimage/pastameal.png";
import BgImage from "../../../Assets/Foodsectionimage/backgroundhero.png"; // 👈 add your bg image here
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
      className="relative h-screen w-full bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: `url(${BgImage})` }}
    >
     

      {/* Content Wrapper */}
      <div className="relative z-10">
        {/* Navbar */}
        <Navbar />

        {/* Main Layout */}
        <div className="grid md:grid-cols-2 h-full items-center px-10">
          {/* LEFT TEXT */}
          <div>
            <p className="text-[12px] tracking-widest text-black mb-2 font-montserrat font-bold">
              FUEL YOUR FITNESS WITH
            </p>

            <h1 className="text-5xl font-extrabold text-black leading-tight">
              CRAFTED <span className="text-orange-500">DAILY</span>
              <br />
              <span className="text-orange-500">WITH REAL</span>
              <br /> INGREDIENTS
            </h1>

            <p className="mt-6 text-black text-[16px] max-w-md font-montserrat font-[500]">
              Tailored Meal Plans Crafted By Nutrition Experts. Fresh,
              Balanced, And Delivered Daily — Designed To Match Your
              Lifestyle.
            </p>

            <button className="mt-8 bg-orange-500 text-white px-6 py-3 font-montserrat font-semibold rounded-full flex items-center gap-2 shadow-lg hover:scale-105 transition">
              View Subscription
              <span className="bg-white text-black rounded-full font-bold h-[27px] w-[27px] flex items-center justify-center">
                →
              </span>
            </button>
          </div>

          {/* RIGHT IMAGE + MENU */}
          <div className="relative flex items-center justify-between">
           

            {/* Plate Image */}
            <motion.img
              key={activeMenu}
              src={menuItems[activeMenu].img}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative w-[720px] h-[720px] mt-[50px] ml-[-80px] object-cover rounded-full right-[30px] z-10"
            />

            {/* RIGHT MENU */}
            <div className="absolute right-[-60px] flex flex-col gap-4">
              {menuItems.map((item, index) => (
                <div
                  key={item.id}
                  onClick={() => setActiveMenu(index)}
                  className="relative cursor-pointer flex items-center gap-3 bg-[#FED39A] px-4 py-2 rounded-full shadow"
                >
                  {/* Animated Active Background */}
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
                  />

                  <div className="z-10">
                    <p className="text-sm font-semibold">New Winter</p>
                    <p className="text-xs text-gray-500">{item.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Delivery Status */}
        <DeliveryStatus />
        <BottomMenu/>

      </div>
    </section>
  );
}

/*
IMPORTANT:
1. Add your background image:
   ../../../Assets/Foodsectionimage/your-bg.png

2. Install framer motion if not:
   npm install framer-motion
*/