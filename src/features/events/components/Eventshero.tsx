import { useEffect, useState } from "react";
import Image1 from "../../../Assets/Events/enetssectionimage.png";
import Image2 from "../../../Assets/Events/eventsectionimgsec.png";
import Image3 from "../../../Assets/Rectangle 2 (3).png";
import Navbar from "../../../../src/features/home/components/Navebar";

import BottomMenu from "../../../../src/features/home/components/BottomMenu";
import DeliveryStatus from "../../../../src/features/home/components/DeliveryStatus";

const slides = [
  {
    image: Image1,
    title1: "CONNECT. CELEBRATE.",
    title2: "EXPERIENCE MORE",
    highlight: "",
    desc: "Discover Nutritious Meal Plans And Quick Bites Designed To Fit Your Lifestyle, Powered By Calor'ye Hive.",
  },
  {
    image: Image2,
    title1: "WEAR YOUR ENERGY.",
    title2: "LIVE YOUR",
    highlight: "STYLE",
    desc: "From Activewear To Streetwear, Find Pieces That Inspire Confidence — Inside And Out.",
  },
  {
    image: Image3,
    title1: "FUEL YOUR BODY WITH",
    title2: "",
    highlight: "SMART, DELICIOUS CHOICES",
    desc: "Discover Nutritious Meal Plans And Quick Bites — Designed To Fit Your Lifestyle, Powered By Calor'ye Hive.",
  },
];

export default function HeroSection() {

  const [current, setCurrent] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);

  }, []);

  return (
    <section className="relative h-[100vh] w-full">

      {/* Slides */}
      {slides.map((slide, index) => (
        <img
          key={index}
          src={slide.image}
          className={`absolute w-full h-full object-cover transition-opacity duration-1000 ${
            current === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Navbar */}
      <Navbar />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Content */}
      <div className="relative h-full flex items-end justify-center pb-32 px-4">

        <div className="backdrop-blur-xsm bg-white/20 p-10 rounded-3xl text-white max-w-7xl w-full transition-all duration-500">

          <h1 className="text-[42px] text-[#38B6FF] font-bold leading-tight">
            {slides[current].title1}
            <br />

            {slides[current].title2 && (
              <>
                {slides[current].title2}{" "}
              </>
            )}

            {slides[current].highlight && (
              <span className="text-orange-400">
                {slides[current].highlight}
              </span>
            )}
          </h1>

          <div className="flex justify-between">

            <p className="mt-4 text-[18px] text-white/80 max-w-2xl">
              {slides[current].desc}
            </p>

            <div className="mt-6 flex items-center gap-6">
              <button className="bg-white text-black px-6 py-3 rounded-[18px] font-semibold flex items-center gap-3 hover:scale-105 transition">
                Explore Now →
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* Carousel Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 ">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`w-3 h-1 rounded-full transition ${
              current === i ? "bg-white scale-125" : "bg-white/40"
            }`}
          />
        ))}
      </div>

      {/* Right Sticky Delivery */}
      <DeliveryStatus />

      {/* Bottom Sticky Menu */}
      <BottomMenu />

    </section>
  );
}