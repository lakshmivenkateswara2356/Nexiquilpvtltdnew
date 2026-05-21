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
    title: "Consultency",
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1200&auto=format&fit=crop",
    profileImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
    category: "Featured",
    name: "Arjun Reddy",
    location: "Hyderabad",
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
    title: "Marketing",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop",
    profileImage:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop",
    category: "Premium",
    name: "Priya Sharma",
    location: "Bengaluru",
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
    title: "Business Advisor",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",
    profileImage:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop",
    category: "Popular",
    name: "Rahul Verma",
    location: "Mumbai",
    price: "620",
    rating: "5.0",
    isActive: false,
    meetingTypes: [
      "Home Visit",
      "Online",
    ],
  },

  {
    id: 4,
    title: "Lawyer",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
    profileImage:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=400&auto=format&fit=crop",
    category: "Trending",
    name: "Neha Kapoor",
    location: "Delhi",
    price: "540",
    rating: "4.7",
    isActive: true,
    meetingTypes: [
      "Video Call",
      "Online",
    ],
  },

  {
    id: 5,
    title: "International Tax Planning",
    image:
      "https://images.unsplash.com/photo-1556155092-490a1ba16284?q=80&w=1200&auto=format&fit=crop",
    profileImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
    category: "Elite",
    name: "Vikram Patel",
    location: "Chennai",
    price: "780",
    rating: "4.9",
    isActive: true,
    meetingTypes: [
      "Home Visit",
      "Online",
    ],
  },
   {
    id: 6,
    title: "Thiru saloon",
    image:
      "https://www.shutterstock.com/image-photo/selangor-malaysia-22nd-june-2019-260nw-1436891618.jpg",
    profileImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRg15HxElHyyxqUeOuep4zERQfxqfQ3AhbrnA&s",
    category: "Elite",
    name: "Vikram Patel",
    location: "Vijaywada",
    price: "280",
    rating: "4.9",
    isActive: true,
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
   3D POSITION STYLES
========================= */

const getPositionStyles = (
  sidebarOpen
) => {
  return sidebarOpen
    ? {
        farLeft: {
          x: -240,
          scale: 0.68,
          opacity: 0.6,
          rotateY: 45,
          z: -250,
          zIndex: 1,
          blur: "blur(1px)",
        },

        left: {
          x: -120,
          scale: 0.84,
          opacity: 0.90,
          rotateY: 22,
          z: -100,
          zIndex: 5,
          blur: "blur(0px)",
        },

        center: {
          x: 0,
          scale: 1,
          opacity: 1,
          rotateY: 0,
          z: 120,
          zIndex: 20,
          blur: "blur(0px)",
        },

        right: {
          x: 120,
          scale: 0.84,
          opacity: 0.90,
          rotateY: -22,
          z: -100,
          zIndex: 5,
          blur: "blur(0px)",
        },

        farRight: {
          x: 240,
          scale: 0.68,
          opacity: 0.6,
          rotateY: -45,
          z: -250,
          zIndex: 1,
          blur: "blur(1px)",
        },
      }
    : {
        farLeft: {
          x: -360,
          scale: 0.8,
          opacity: 0.6,
          rotateY: 45,
          z: -250,
          zIndex: 1,
          blur: "blur(1px)",
        },

        left: {
          x: -190,
          scale: 0.9,
          opacity: 0.72,
          rotateY: 22,
          z: -100,
          zIndex: 5,
          blur: "blur(0px)",
        },

        center: {
          x: 0,
          scale: 1.08,
          opacity: 1,
          rotateY: 0,
          z: 120,
          zIndex: 20,
          blur: "blur(0px)",
        },

        right: {
          x: 190,
          scale: 0.9,
          opacity: 1,
          rotateY: -22,
          z: -100,
          zIndex: 5,
          blur: "blur(0px)",
        },

        farRight: {
          x: 360,
          scale: 0.8,
          opacity: 1,
          rotateY: -45,
          z: -250,
          zIndex: 1,
          blur: "blur(1px)",
        },
      };
};

/* =========================
   CARD
========================= */

const TileCard = memo(
  ({
    card,
    position,
    onNavigate,
    sidebarOpen,
  }) => {
    const [fav, setFav] =
      useState(false);

    if (!card) return null;

    const isActive =
      card.isActive ?? true;

    const styles =
      getPositionStyles(
        sidebarOpen
      );

    const currentStyle =
      styles[position];

    return (
      <motion.div
        layout
        layoutId={`card-${card.id}`}
        initial={false}
        animate={{
          scale:
            currentStyle.scale,

          opacity:
            currentStyle.opacity,

          x: currentStyle.x,

          rotateY:
            currentStyle.rotateY,

          z: currentStyle.z,

          zIndex:
            currentStyle.zIndex,

          filter:
            currentStyle.blur,
        }}
        transition={{
          duration: 1.6,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          transformStyle:
            "preserve-3d",
        }}
        className="absolute"
      >
        <motion.div
          whileHover={{
            y:
              position === "center"
                ? -5
                : -2,
          }}
          onClick={() =>
            onNavigate &&
            onNavigate(card)
          }
          className={`
            group
            relative
            overflow-hidden
            rounded-[28px]
            shadow-[0_10px_30px_rgba(0,0,0,0.12)]
            transition-all duration-700
            
            ${
              sidebarOpen
                ? "w-[250px] h-[290px]"
                : "w-[280px] h-[320px]"
            }
          `}
        >
          {/* IMAGE */}

          <motion.img
            src={card.image}
            alt={card.title}
            className="absolute w-full h-full object-cover"
            animate={{
              scale:
                position ===
                "center"
                  ? 1.05
                  : 1,
            }}
            transition={{
              duration: 5,
            }}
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
                fill={
                  fav
                    ? "#ef4444"
                    : "transparent"
                }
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
                  src={card.profileImage}
                  alt={card.name}
                  className="w-[38px] h-[38px] rounded-full border-2 border-white shadow-md object-cover"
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
  cards: cardsProp,
  onNavigate,
  sidebarOpen = true,
}) {
  const cardsData = cardsProp?.length ? cardsProp : cards;
  const [index, setIndex] =
    useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(
        (prev) =>
          (prev + 1) %
          cardsData.length
      );
    }, 3500);

    return () =>
      clearInterval(interval);
  }, []);

  const getCard = (offset) => {
    return cardsData[
      (index +
        offset +
        cardsData.length) %
        cardsData.length
    ];
  };

  const visibleCards = [
    {
      position: "farLeft",
      card: getCard(-2),
    },

    {
      position: "left",
      card: getCard(-1),
    },

    {
      position: "center",
      card: getCard(0),
    },

    {
      position: "right",
      card: getCard(1),
    },

    {
      position: "farRight",
      card: getCard(2),
    },
  ];

  return (
    <div
      className={`
        w-full
        flex
        items-center
        justify-center
        overflow-hidden
        px-2
        transition-all
        duration-700
        
        ${
          sidebarOpen
            ? "h-[320px]"
            : "h-[380px]"
        }
      `}
      style={{
        perspective: "2200px",
      }}
    >
      <div
        className={`
          relative
          h-[320px]
          flex
          items-center
          justify-center
          transition-all
          duration-700

          ${
            sidebarOpen
              ? "max-w-[900px]"
              : "max-w-[1400px]"
          }
        `}
        style={{
          transformStyle:
            "preserve-3d",
        }}
      >
        <AnimatePresence mode="popLayout">
          {visibleCards.map(
            ({ card, position }) => (
              <TileCard
                key={card.id}
                card={card}
                position={position}
                onNavigate={
                  onNavigate
                }
                sidebarOpen={
                  sidebarOpen
                }
              />
            )
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}