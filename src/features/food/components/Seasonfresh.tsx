"use client";

import React from "react";

type BowlCard = {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  rotate: string;
  zIndex: number;
};

const bowlData: BowlCard[] = [
  {
    id: 1,
    title: "Fresh Season Bowls",
    subtitle: "A New Lineup Of Wholesome Flavors",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1200&auto=format&fit=crop",
    rotate: "-8deg",
    zIndex: 1,
  },

  {
    id: 2,
    title: "Fresh Season Bowls",
    subtitle: "A New Lineup Of Wholesome Flavors",
    image:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1200&auto=format&fit=crop",
    rotate: "-3deg",
    zIndex: 2,
  },

  {
    id: 3,
    title: "Fresh Season Bowls",
    subtitle: "A New Lineup Of Wholesome Flavors",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop",
    rotate: "6deg",
    zIndex: 3,
  },
];

export default function SeasonalBowlsSection() {
  return (
    <section className="w-full bg-[#f5efe6] overflow-hidden py-20 px-6 md:px-12 lg:px-20">
      {/* TOP CONTENT */}
      <div className="relative flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
        {/* LEFT RED LINE */}
        <div className="absolute left-0 top-0 hidden md:block">
          <div className="relative flex flex-col items-center">
            <div className="w-[2px] h-[95px] bg-[#d50000]" />
            <div className="w-4 h-4 rounded-full bg-[#d50000]" />
          </div>
        </div>

        {/* HEADING */}
        <div className="lg:pt-12 pl-10">
          <h1 className="text-[32px] md:text-[38px] leading-[0.95] font-bold text-[#3d3d3d] tracking-[-2px] max-w-[500px]">
            Season’s Fresh
            <br />
            Picks Are Here!
          </h1>
        </div>

        {/* RIGHT TEXT */}
        <div className="flex items-start gap-6 max-w-[820px] pt-3">
          <div className="w-[2px] h-[45px] bg-[#c9beb3]" />

          <p className="text-[16px] leading-[1.6] text-[#575757] font-medium">
            Discover Our New Range Of Wholesome Bowls — Crafted
            <br />
            With{" "}
            <span className="text-[#df3b2f] font-semibold">
              Seasonal Ingredients And Balanced Nutrition.
            </span>
          </p>
        </div>
      </div>

      {/* CARD SECTION */}
      <div className="relative mt-6 flex justify-center items-center min-h-[520px]">
        {bowlData.map((card, index) => (
          <div
            key={card.id}
            className="absolute rounded-[28px]  overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.25)] group cursor-pointer transition-all duration-500 hover:-translate-y-4"
            style={{
              width: "380px",
              height: "300px",
              transform: `rotate(${card.rotate})`,
              left: `${index * 250}px`,
              zIndex: card.zIndex,
            }}
          >
            {/* IMAGE */}
            <img
              src={card.image}
              alt={card.title}
              className="w-full h-full object-cover"
            />

            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

            {/* CONTENT */}
            <div className="absolute bottom-0 left-0 w-full p-6">
              <h3 className="text-white text-[15px]  leading-tight ">
                {card.title}
              </h3>

              <p className="text-white/90 text-[13px]  font-medium">
                {card.subtitle}
              </p>
            </div>

            {/* BUTTON */}
            {card.id === 3 && (
              <button className="absolute bottom-6 right-6 w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-xl hover:scale-110 transition-all duration-300">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M5 12H19"
                    stroke="#111"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />

                  <path
                    d="M13 6L19 12L13 18"
                    stroke="#111"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}