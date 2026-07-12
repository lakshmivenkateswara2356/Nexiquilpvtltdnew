"use client";

import React, { useState } from "react";

type BowlCard = {
  id: number;
  title: string;
  subtitle: string;
  image: string;
};

const bowlData: BowlCard[] = [
  {
    id: 1,
    title: "Fresh Season Bowls",
    subtitle: "A New Lineup Of Wholesome Flavors",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Fresh Season Bowls",
    subtitle: "A New Lineup Of Wholesome Flavors",
    image:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Fresh Season Bowls",
    subtitle: "A New Lineup Of Wholesome Flavors",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function SeasonalBowlsSection() {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  const desktopPositions = [
    {
      left: "40px",
      rotate: "-10deg",
      zIndex: 1,
    },
    {
      left: "300px",
      rotate: "-8deg",
      zIndex: 2,
    },
    {
      left: "560px",
      rotate: "-6deg",
      zIndex: 3,
    },
  ];

  return (
    <section className="w-full bg-[#f4ede3] overflow-hidden py-16 lg:py-24 px-5 md:px-8 lg:px-16">
      {/* HEADER */}
      <div className="relative flex flex-col lg:flex-row justify-between gap-8 lg:gap-12">
        <div className="absolute left-0 top-0 hidden md:block">
          <div className="flex flex-col items-center">
            <div className="w-[2px] h-[95px] bg-[#d30000]" />
            <div className="w-4 h-4 rounded-full bg-[#d30000]" />
          </div>
        </div>

        <div className="md:pl-12">
          <h2
            className="
              text-[32px]
              sm:text-[42px]
              md:text-[52px]
              lg:text-[62px]
              leading-[0.95]
              font-bold
              tracking-[-1px]
              lg:tracking-[-2px]
              text-[#3d3d3d]
            "
          >
            Season’s Fresh
            <br />
            Picks Are Here!
          </h2>
        </div>

        <div className="flex items-start md:items-center gap-4 md:gap-6 max-w-[720px]">
          <div className="hidden md:block w-[2px] h-[60px] bg-[#c9c0b7]" />

          <p
            className="
              text-[15px]
              sm:text-[16px]
              md:text-[18px]
              lg:text-[20px]
              leading-[1.6]
              text-[#555]
            "
          >
            Discover Our New Range Of Wholesome Bowls —
            Crafted With{" "}
            <span className="text-[#df3b2f] font-semibold">
              Seasonal Ingredients And Balanced Nutrition.
            </span>
          </p>
        </div>
      </div>

      {/* MOBILE/TABLET */}
      <div className="lg:hidden mt-12">
        <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
          {bowlData.map((card) => (
            <div
              key={card.id}
              className="
                flex-shrink-0
                w-[300px]
                sm:w-[380px]
                snap-center
              "
            >
              <div className="relative h-[360px] rounded-[28px] overflow-hidden shadow-xl">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 w-full p-6">
                  <h3 className="text-white text-[22px] font-semibold">
                    {card.title}
                  </h3>

                  <p className="text-white/90 text-sm mt-1">
                    {card.subtitle}
                  </p>

                  {card.id === 3 && (
                    <button className="mt-5 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg">
                      →
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DESKTOP */}
      <div className="hidden lg:block relative mt-20 h-[500px]">
        {bowlData.map((card, index) => {
          const isActive = activeCard === card.id;

          return (
            <div
              key={card.id}
              onMouseEnter={() => setActiveCard(card.id)}
              onMouseLeave={() => setActiveCard(null)}
              className="absolute top-0 transition-all duration-500 ease-out cursor-pointer"
              style={{
                left: desktopPositions[index].left,
                zIndex: isActive
                  ? 100
                  : desktopPositions[index].zIndex,
                transform: isActive
                  ? "translateY(-20px) rotate(0deg)"
                  : `rotate(${desktopPositions[index].rotate})`,
              }}
            >
              {isActive && (
                <div className="absolute -inset-5 rounded-[36px] bg-red-500/20 blur-3xl" />
              )}

              <div className="relative w-[500px] h-[380px] rounded-[30px] overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.25)]">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

                <div className="absolute bottom-0 left-0 w-full px-8 py-7">
                  <h3 className="text-white text-[20px] font-semibold">
                    {card.title}
                  </h3>

                  <p className="text-white/90 text-[15px]">
                    {card.subtitle}
                  </p>
                </div>

                {card.id === 3 && (
                  <button className="absolute bottom-8 right-8 w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-xl hover:scale-110 transition-all duration-300">
                    <svg
                      width="22"
                      height="22"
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
            </div>
          );
        })}
      </div>
    </section>
  );
}