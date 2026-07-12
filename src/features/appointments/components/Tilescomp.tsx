"use client";

import { memo, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, HomeIcon, Heart, ArrowRight, Video, Laptop } from "lucide-react";

/* =========================
   IMPORT BACKEND DATA
========================= */

// adjust path based on your project
import {
  getEliteServices,
  EliteService,
} from "../services/eliteServicesApi";


type TilePosition =
  | "farLeft"
  | "left"
  | "center"
  | "right"
  | "farRight";

interface TileCardProps {
  card: EliteService;
  position: TilePosition;
  onNavigate?: (
    card: EliteService
  ) => void;
  sidebarOpen: boolean;
}

/* =========================
   TYPES
========================= */

interface TileCardProps {
  card: EliteService;
  position: "farLeft" | "left" | "center" | "right" | "farRight";
  onNavigate?: (card: EliteService) => void;
  sidebarOpen: boolean;
}

/* =========================
   ICON HELPER (FIXED)
========================= */

const getIcon = (type: string) =>  {
  const t = type.toLowerCase();

  if (t.includes("home")) return <HomeIcon size={8} />;
  if (t.includes("video")) return <Video size={8} />;
  if (t.includes("online") || t.includes("virtual"))
    return <Laptop size={8} />;

  return <HomeIcon size={8} />;
};

/* =========================
   3D POSITION STYLES (UNCHANGED)
========================= */

const getPositionStyles = (
  sidebarOpen: boolean
) => {
  return sidebarOpen
    ? {
        farLeft: { x: -240, scale: 0.68, opacity: 0.6, rotateY: 45, z: -250, zIndex: 1, blur: "blur(1px)" },
        left: { x: -120, scale: 0.84, opacity: 0.9, rotateY: 22, z: -100, zIndex: 5, blur: "blur(0px)" },
        center: { x: 0, scale: 1, opacity: 1, rotateY: 0, z: 120, zIndex: 20, blur: "blur(0px)" },
        right: { x: 120, scale: 0.84, opacity: 0.9, rotateY: -22, z: -100, zIndex: 5, blur: "blur(0px)" },
        farRight: { x: 240, scale: 0.68, opacity: 0.6, rotateY: -45, z: -250, zIndex: 1, blur: "blur(1px)" },
      }
    : {
        farLeft: { x: -360, scale: 0.8, opacity: 0.6, rotateY: 45, z: -250, zIndex: 1, blur: "blur(1px)" },
        left: { x: -190, scale: 0.9, opacity: 0.72, rotateY: 22, z: -100, zIndex: 5, blur: "blur(0px)" },
        center: { x: 0, scale: 1.08, opacity: 1, rotateY: 0, z: 120, zIndex: 20, blur: "blur(0px)" },
        right: { x: 190, scale: 0.9, opacity: 1, rotateY: -22, z: -100, zIndex: 5, blur: "blur(0px)" },
        farRight: { x: 360, scale: 0.8, opacity: 1, rotateY: -45, z: -250, zIndex: 1, blur: "blur(1px)" },
      };
};

/* =========================
   CARD COMPONENT (UNCHANGED UI)
========================= */

const TileCard = memo(
  ({
    card,
    position,
    onNavigate,
    sidebarOpen,
  }: TileCardProps) => {
  const [fav, setFav] = useState(false);


  if (!card) return null;

  const styles = getPositionStyles(sidebarOpen);
  const currentStyle = styles[position];

  return (
    <motion.div
      layout
      layoutId={`card-${card.id}`}
      animate={{
        scale: currentStyle.scale,
        opacity: currentStyle.opacity,
        x: currentStyle.x,
        rotateY: currentStyle.rotateY,
        z: currentStyle.z,
        zIndex: currentStyle.zIndex,
        filter: currentStyle.blur,
      }}
      transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformStyle: "preserve-3d" }}
      className="absolute"
    >
      <motion.div
        whileHover={{ y: position === "center" ? -5 : -2 }}
        onClick={() => onNavigate && onNavigate(card)}
        className={`group relative overflow-hidden rounded-[28px] shadow-[0_10px_30px_rgba(0,0,0,0.12)] transition-all duration-700 ${
          sidebarOpen ? "w-[250px] h-[290px]" : "w-[280px] h-[320px]"
        }`}
      >
        {/* IMAGE */}
        <motion.img
          src={card.image}
          className="absolute w-full h-full object-cover"
          animate={{ scale: position === "center" ? 1.05 : 1 }}
        />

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
              fill={fav ? "#ef4444" : "transparent"}
              stroke={fav ? "#ef4444" : "black"}
            />
          </button>
        </div>

        {/* CONTENT */}
        <div className="relative z-10 h-full flex flex-col justify-end text-white">
          <div className="absolute bottom-0 w-full h-[120px] backdrop-blur-[12px] bg-black/10" />

          {/* PROFILE */}
          <div className="absolute bottom-[108px] left-3 z-20">
            <img
              src={card.profileImage}
              className="w-[38px] h-[38px] rounded-full border-2 border-white object-cover"
            />
          </div>

          {/* DETAILS */}
          <div className="relative px-3 pb-3 mt-[130px] flex justify-between">
            <div>
              <h2 className="text-[12px] font-semibold">{card.title}</h2>
              <p className="text-[8px] text-white/80">{card.name}</p>

              <div className="flex items-center gap-1 text-[8px] mt-[2px]">
                <MapPin size={9} color="#ff4d4f" />
                {card.location}
              </div>

              <p className="text-[18px] font-bold">₹{card.price}</p>
            </div>

            <div className="flex flex-col items-end gap-1">
              {card.meetingTypes?.map((type, i) => (
                <span key={i} className="bg-white text-black px-2 py-[3px] rounded-full text-[7px] flex gap-1">
                  {getIcon(type)}
                  {type}
                </span>
              ))}
            </div>
          </div>

          <div className="absolute bottom-3 right-3 w-7 h-7 rounded-full border border-white/40 flex items-center justify-center">
            <ArrowRight size={10} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
});

/* =========================
   MAIN COMPONENT
========================= */

export default function Tilecomp({
  onNavigate,
  sidebarOpen = true,
}: {
  onNavigate?: (card: EliteService) => void;
  sidebarOpen?: boolean;
}) {
  const [cards, setCards] = useState<EliteService[]>([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const loadServices = async () => {
      try {
        const data = await getEliteServices();
        setCards(data);
      } catch (error) {
        console.error(
          "Failed to load elite services:",
          error
        );
      }
    };

    loadServices();
  }, []);

  useEffect(() => {
    if (!cards.length) return;

    const interval = setInterval(() => {
      setIndex(
        (prev) => (prev + 1) % cards.length
      );
    }, 3500);

    return () => clearInterval(interval);
  }, [cards]);

  if (!cards.length) {
    return (
      <div className="h-[320px] flex items-center justify-center text-gray-500">
        Loading...
      </div>
    );
  }

  const getCard = (offset: number) =>
    cards[
      (index + offset + cards.length) %
        cards.length
    ];

  const visibleCards: {
  position: TilePosition;
  card: EliteService;
}[] = [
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
      className={`w-full flex items-center justify-center overflow-hidden px-2 transition-all duration-700 ${
        sidebarOpen
          ? "h-[320px]"
          : "h-[380px]"
      }`}
      style={{ perspective: "2200px" }}
    >
      <div
        className={`relative h-[320px] flex items-center justify-center ${
          sidebarOpen
            ? "max-w-[900px]"
            : "max-w-[1400px]"
        }`}
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        <AnimatePresence>
          {visibleCards.map(
            ({ card, position }) => (
              <TileCard
                key={card.id}
                card={card}
                position={position as TilePosition}
                onNavigate={onNavigate}
                sidebarOpen={sidebarOpen}
              />
            )
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}