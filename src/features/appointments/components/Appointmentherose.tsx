"use client";

import { useEffect, useState } from "react";
import Image1 from "../../../Assets/Appointment/appontment.png";
import Image2 from "../../../Assets/Appointment/appontment.png";
import Image3 from "../../../Assets/Appointment/appontment.png";

import Navbar from "../../../../src/features/appointments/components/AppointmentNavbar";
import BottomMenu from "../../../../src/features/home/components/BottomMenu";
import { ArrowRight } from "lucide-react";
import NotificationStack from "./NotificationStack";

const slides = [
  {
    image: Image1,
    redTitle: "APPOINTMENT'S.",
    title1: "TIME SAVER",
    title2: "EASY & FAST",
    desc: "Discover Quick Appointments Services And Gig Workers Near You — Designed To Simplify Your Lifestyle, Powered By Calor'ye Hive.",
  },
  {
    image: Image2,
    redTitle: "BOOK FAST.",
    title1: "NO WAITING",
    title2: "ANYTIME",
    desc: "Book Trusted Professionals Instantly — From Doctors To Home Services In Just Few Clicks.",
  },
  {
    image: Image3,
    redTitle: "SMART BOOKING.",
    title1: "SAVE TIME",
    title2: "LIVE EASY",
    desc: "Experience Seamless Appointment Scheduling — Built For Speed, Comfort And Efficiency.",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[100dvh] w-full overflow-hidden">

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

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Navbar */}
      <Navbar />

      {/* 🔥 NOTIFICATIONS ONLY (SLIDE 0) */}
      {current === 0 && (
        <div className="absolute inset-0 flex items-center justify-start z-30 px-4">
          <NotificationStack />
        </div>
      )}

      {/* 🔥 ORIGINAL HERO CONTENT (UNCHANGED) */}
      {current !== 0 && (
        <div
          className="relative h-full flex items-end justify-center 
          pb-20 sm:pb-24 md:pb-28 
          px-3 sm:px-6 md:px-8"
        >
          <div className="w-full max-w-6xl">

            {/* Glass Card */}
            <div
              className="
              backdrop-blur-xl bg-white/10 border border-white/20 
              rounded-2xl sm:rounded-3xl
              px-4 py-5
              sm:px-8 sm:py-8 
              md:px-10 md:py-10
              text-white shadow-xl
            "
            >

              {/* Heading */}
              <h1 className="leading-tight">
                <span
                  className="
                  text-[#7C0002] font-extrabold block text-montserrat
                  text-[20px] sm:text-[28px] md:text-[36px] lg:text-[40px]
                "
                >
                  {slides[current].redTitle}
                </span>

                <span
                  className="
                  font-bold block text-montserrat
                  text-[22px] sm:text-[32px] md:text-[38px] lg:text-[42px]
                "
                >
                  {slides[current].title1}
                </span>

                <span
                  className="
                  font-bold block text-montserrat
                  text-[22px] sm:text-[32px] md:text-[38px] lg:text-[42px]
                "
                >
                  {slides[current].title2}
                </span>
              </h1>

              {/* Bottom Row */}
              <div
                className="
                mt-4 sm:mt-6 
                flex flex-col md:flex-row 
                md:items-center md:justify-between 
                gap-4 md:gap-10
              "
              >

                {/* Description */}
                <p
                  className="
                  text-white/80 text-montserrat leading-relaxed
                  text-[13px] sm:text-[15px] md:text-[16px]
                  max-w-full md:max-w-2xl
                "
                >
                  {slides[current].desc}
                </p>

                {/* Divider */}
                <div className="hidden md:block w-[1px] h-12 bg-white/40" />

                {/* Button */}
                <div className="flex items-center mt-2 md:mt-0">
                  <button
                    className="
                    flex items-center justify-between
                    bg-white text-black text-montserrat
                    px-4 py-2 
                    border-b-4 border-[#2A88BF]
                    sm:px-5 sm:py-2.5 
                    md:px-6 md:py-3 
                    rounded-[20px]
                    text-[13px] sm:text-[14px] md:text-[15px]
                    w-[150px] sm:w-auto
                    hover:scale-105 transition-all
                  "
                  >
                    Explore Now
                    <ArrowRight size={14} />
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>
      )}

      {/* Dots */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`h-[3px] sm:h-[4px] rounded-full transition-all duration-300 ${
              current === i ? "w-6 sm:w-8 bg-white" : "w-3 sm:w-4 bg-white/40"
            }`}
          />
        ))}
      </div>

      <BottomMenu />
    </section>
  );
}