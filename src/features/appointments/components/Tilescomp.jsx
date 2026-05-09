"use client";

import { memo, useEffect, useState } from "react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import {
  MapPin,
  HomeIcon,
  Heart,
  ArrowRight,
  Video,
  Laptop,
} from "lucide-react";

/* =========================
   SAMPLE DATA
========================= */

const cards = [
  {
    id: 1,
    title: "Executive Strategy Consulting",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
    category: "Featured",
    name: "Sarah Johnson",
    location: "New York",
    price: "450",
    rating: "4.9",
    isActive: true,
    meetingTypes: [
      "Home Visit",
      "Video Call",
    ],
  },

  {
    id: 2,
    title: "Business Growth Planning",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1200&auto=format&fit=crop",
    category: "Premium",
    name: "Michael Smith",
    location: "California",
    price: "320",
    rating: "4.8",
    isActive: true,
    meetingTypes: [
      "Online",
      "Video Call",
    ],
  },

  {
    id: 3,
    title: "Startup Financial Advisory",
    image:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
    category: "Popular",
    name: "Emma Wilson",
    location: "London",
    price: "620",
    rating: "5.0",
    isActive: false,
    meetingTypes: [
      "Home Visit",
      "Online",
    ],
  },
];

/* =========================
   ICON HELPER
========================= */

const getIcon = (type) => {
  const t = type.toLowerCase();

  if (t.includes("home"))
    return <HomeIcon size={8} />;

  if (t.includes("video"))
    return <Video size={8} />;

  if (
    t.includes("online") ||
    t.includes("virtual")
  )
    return <Laptop size={8} />;

  return <HomeIcon size={8} />;
};

/* =========================
   CARD
========================= */

const TileCard = memo(
  ({
    card,
    active,
    position,
    onNavigate,
  }) => {
    const [fav, setFav] =
      useState(false);

    if (!card) return null;

    const isActive =
      card.isActive ?? true;

    return (
      <motion.div
        onClick={() =>
          onNavigate &&
          onNavigate(card)
        }
        initial={false}
        animate={{
  scale: active ? 1 : 0.84,

  opacity: active
    ? 1
    : 0.5,

  x:
    position === "left"
      ? -100
      : position === "right"
      ? 100
      : 0,

  y:
    position === "left"
      ? 14
      : position === "right"
      ? 14
      : 0,

  rotate:
    position === "left"
      ? -8
      : position === "right"
      ? 8
      : 0,

  zIndex: active
    ? 20
    : 10,

  filter: active
    ? "blur(0px)"
    : "blur(0.8px)",
}}
        transition={{
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute cursor-pointer"
      >
        <motion.div
          whileHover={{
            y: active ? -4 : 0,
          }}
          className={`
            group
            relative
            overflow-hidden
            rounded-[28px]
            transition-all duration-700
            shadow-[0_10px_30px_rgba(0,0,0,0.12)]
            ${
              active
                ? "w-[250px] h-[290px]"
                : "w-[250px] h-[290px]"
            }
          `}
        >
          {/* IMAGE */}

          <img
            src={card.image}
            alt={card.title}
            className="absolute w-full h-full object-cover"
          />

          {/* OVERLAY */}

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

          {/* CATEGORY */}

          <div className="absolute top-3 left-3 z-20">
            <span className="text-[8px] uppercase bg-white/30 border border-white/20 backdrop-blur-md px-2 py-[3px] rounded-full text-white">
              {card.category}
            </span>
          </div>

          {/* HEART */}

          <div className="absolute top-3 right-3 z-20">
            <button
              onClick={(e) => {
                e.stopPropagation();

                setFav(!fav);
              }}
              className="w-7 h-7 rounded-full bg-white/80 flex items-center justify-center"
            >
              <Heart
                size={12}
                stroke={
                  fav
                    ? "#ef4444"
                    : "black"
                }
              />
            </button>
          </div>

          {/* CONTENT */}

          <div className="relative z-10 h-full flex flex-col justify-end text-white">
            {/* BLUR BG */}

            <div className="absolute bottom-0 w-full h-[120px] backdrop-blur-[12px] bg-black/10" />

            {/* PROFILE */}

            <div className="absolute bottom-[108px] left-3 z-20">
              <div className="flex justify-between items-center gap-[100px]">
                <img
                  src={`https://randomuser.me/api/portraits/women/${
                    card.id + 10
                  }.jpg`}
                  className="w-[38px] h-[38px] rounded-full border-2 border-white shadow-md"
                />

                <div className="flex items-center gap-1 ml-[40px] mt-[14px] px-2 py-[2px] bg-white text-black text-[8px] rounded">
                  ⭐ {card.rating}
                </div>
              </div>

              <span
                className={`absolute bottom-1 left-[2px] w-2 h-2 rounded-full border border-white ${
                  isActive
                    ? "bg-green-500"
                    : "bg-red-500"
                }`}
              />
            </div>

            {/* DETAILS */}

            <div className="relative px-3 pb-3 mt-[130px] flex justify-between items-start gap-2">
              {/* LEFT */}

              <div className="flex flex-col gap-[2px] flex-1 min-w-0">
                <h2 className="text-[12px] font-semibold w-[120px] overflow-hidden whitespace-nowrap text-ellipsis">
                  {card.title}
                </h2>

                <p className="text-[8px] text-white/80">
                  {card.name}
                </p>

                <div className="flex items-center gap-1 text-[8px] mt-[2px]">
                  <MapPin
                    size={9}
                    color="#ff4d4f"
                  />

                  {card.location}
                </div>

                <div className="mt-1">
                  <p className="text-[7px] text-white/70">
                    Price starts from
                  </p>

                  <p className="text-[18px] font-bold leading-none">
                    ₹{card.price}
                  </p>
                </div>
              </div>

              {/* RIGHT */}

              <div className="flex flex-col items-end gap-1 max-h-[65px] overflow-y-auto no-scrollbar">
                {card.meetingTypes?.map(
                  (type, i) => (
                    <span
                      key={i}
                      className="bg-white text-black px-2 py-[3px] rounded-full text-[7px] flex items-center gap-1 whitespace-nowrap"
                    >
                      {getIcon(type)}

                      {type}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* ARROW */}

            <div className="absolute bottom-3 right-3 w-7 h-7 rounded-full border border-white/40 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
              <ArrowRight size={10} />
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  }
);

/* =========================
   MAIN COMPONENT
========================= */

export default function Tilecomp({
  onNavigate,
}) {
  const [index, setIndex] =
    useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(
        (prev) =>
          (prev + 1) %
          cards.length
      );
    }, 3200);

    return () =>
      clearInterval(interval);
  }, []);

  const prevIndex =
    index === 0
      ? cards.length - 1
      : index - 1;

  const nextIndex =
    (index + 1) % cards.length;

  return (
    <div className="w-full h-[300px] flex items-center justify-center overflow-hidden px-2">
      <div className="relative w-full max-w-[520px] h-[290px] flex items-center justify-center">
        {/* LEFT */}

        <TileCard
          card={cards[prevIndex]}
          active={false}
          position="left"
          onNavigate={onNavigate}
        />

        {/* CENTER */}

        <AnimatePresence mode="wait">
          <TileCard
            key={cards[index].id}
            card={cards[index]}
            active={true}
            position="center"
            onNavigate={onNavigate}
          />
        </AnimatePresence>

        {/* RIGHT */}

        <TileCard
          card={cards[nextIndex]}
          active={false}
          position="right"
          onNavigate={onNavigate}
        />
      </div>
    </div>
  );
}