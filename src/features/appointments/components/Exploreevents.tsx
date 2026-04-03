"use client";

import { useEffect, useState, memo, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Shield,
  Zap,
  Calendar,
  Lock,
  Headphones,
  BadgeCheck,
  CreditCard,
} from "lucide-react";
import { MapPin, HomeIcon, ArrowRight } from "lucide-react";
import Exploreeventcards from "../../appointments/components/Explorealleventcards";
import Topcompo from "../../appointments/components/topcomophome";

import ELiteimage from "../../../Assets/Appointment/lawyercard.png";
import Itimages from "../../../Assets/Appointment/tech.png";
import DoctorImages from "../../../Assets/Appointment/doctorcard.png";

/* ================= SMALL CARD ================= */
const SmallCard = memo(({ card, onNavigate }: any) => (
  <div className="bg-white flex justify-between rounded-2xl p-3 shadow-sm hover:shadow-md transition">
    <div>
      <span className="text-[10px] bg-black text-white px-2 py-1 rounded-full">
        {card.tag}
      </span>

      <h3 className="mt-0 text-[25px] font-[300] text-gray-800">
        {card.title}
      </h3>

      <p className="text-[13px] text-black -mt-[2px]">
        {card.location}
      </p>

      <p className="text-[10px] text-gray-500">STARTING FROM</p>

      <p className="mt-0 text-3xl font-bold text-gray-900">
        ₹{card.price}
      </p>
    </div>

    <div className="flex gap-2">
      {card.images.map((img: string, i: number) => (
        <div
          key={i}
          onClick={() => onNavigate(card, i)}
          className="relative w-20 h-[130px] rounded-xl overflow-hidden cursor-pointer group
          transition-all duration-500 ease-out
          hover:shadow-[0_0_40px_rgba(59,130,246,0.9)]"
        >
          <img
            loading="lazy"
            src={`${img}?w=300&q=70`}
            className="w-full h-full object-cover group-hover:scale-105 transition"
          />

          <div className="absolute flex items-center top-1 left-4 z-10">
            <span className="text-[8px] bg-[#2A88BF]/70 text-white px-2 py-[2px] rounded-full backdrop-blur-sm">
              {card.serviceType}
            </span>
          </div>

          <div className="absolute bottom-1 right-1 z-10">
            <div className="text-[8px] px-2 py-[2px] rounded-full bg-white/80 backdrop-blur-md text-black font-medium flex items-center gap-1 group-hover:bg-black group-hover:text-white transition">
              Visit →
            </div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        </div>
      ))}
    </div>
  </div>
));

/* ================= FEATURED CARD ================= */
const FeaturedCard = memo(({ card, onNavigate }: any) => (
  <div
    onClick={() => onNavigate(card)}
    className="relative w-full h-[320px] rounded-[22px] overflow-hidden
    transition-all duration-500 ease-out
    hover:shadow-[0_0_40px_rgba(59,130,246,0.9)] cursor-pointer"
  >
    <img
      loading="lazy"
      src={`${card.image}?w=600&q=80`}
      className="absolute inset-0 w-full h-full object-cover"
    />

    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

    <div className="absolute top-3 left-3 z-20">
      <span className="text-[10px] tracking-widest uppercase bg-white/40 backdrop-blur-md px-3 py-[5px] rounded-full text-white/90">
        {card.category || "HAIRCUTS & SHAVES"}
      </span>
    </div>

    <div className="absolute top-3 right-3 z-20">
      <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-md">
        ❤
      </div>
    </div>

    <div className="relative z-10 h-full flex flex-col justify-end text-white">
      <div className="absolute bottom-0 left-0 w-full h-[151px]
        bg-white/1 backdrop-blur-[4px] backdrop-saturate-150 border-t border-white/20" />

      <div className="absolute bottom-[129px] left-4 z-20 flex items-center gap-2">
        <img
          loading="lazy"
          src={`https://randomuser.me/api/portraits/women/${card.id + 10}.jpg`}
          className="w-[58px] h-[58px] rounded-full border-2 border-white"
        />
      </div>

      <div className="relative px-4 pb-4 space-y-[0px]">
        <div className="flex justify-between items-center">
          <h2 className="text-[25px] font-semibold">{card.title}</h2>
          <div className="flex items-center gap-1 px-2 py-[2px] bg-white rounded-md text-[10px] text-black font-medium shadow">
            ⭐ {card.rating || 4.7}
          </div>
        </div>

        <div className="flex flex-row">
          <div className="hidden md:block w-[1px] h-[19px] mr-1 -mt-1 bg-gray-400" />
          <p className="text-[12px] text-white/80">
            {card.name || "K. Snehitha"}
          </p>
        </div>

        <div className="flex flex-row justify-between gap-1 text-[9px] text-white/70">
          <div className="flex flex-row gap-1">
            <MapPin size={12} className="text-[#7C0002]" />
            {card.location || "Banjara Hills, Hyderabad"}
          </div>

          <span className="bg-white flex flex-row text-black px-2 py-[3px] gap-2 rounded-full text-[10px]">
            <HomeIcon size={7} className="mt-1" />
            {card.tag || "Home-visit"}
          </span>
        </div>

        <div className="flex justify-between items-end">
          <div>
            <p className="text-[9px] text-white/60">Price starts from</p>
            <p className="text-[28px] -mt-[10px] font-bold">
              ₹{card.price || 500}
            </p>
          </div>

          <div className="w-9 h-9 rounded-full border border-white/40 flex items-center justify-center">
            <ArrowRight size={12} />
          </div>
        </div>
      </div>
    </div>
  </div>
));

/* ================= MAIN PAGE ================= */
export default function ExploreEvents() {
  const [cards, setCards] = useState<any[]>([]);
  const [activeFilter, setActiveFilter] = useState("Elite Partners");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    setCards([
      {
        id: 1,
        type: "small",
        title: "Lawyer",
        location: "Jaipur",
        price: 500,
        tag: "Verified",
        serviceType: "Lawyer",
        rating: 4.7,
        images: [ELiteimage, DoctorImages],
      },
      {
        id: 2,
        type: "small",
        title: "IT",
        location: "Jaipur",
        price: 0,
        tag: "Popular",
        serviceType: "Software",
        rating: 4.7,
        images: [Itimages, DoctorImages],
      },
      {
        id: 3,
        type: "featured",
        category: "Beauty",
        title: "Barber Shop",
        name: "Snehitha",
        serviceType: "Barber",
        rating: 4.7,
        image: DoctorImages,
      },
      {
        id: 4,
        type: "featured",
        category: "Fitness",
        title: "Gym Trainer",
        name: "Rahul",
        serviceType: "Fitness trainer",
        rating: 4.7,
        image: DoctorImages,
      },
    ]);
  }, []);

  /* ✅ navigation */
  const handleNavigate = useCallback((card: any, imgIndex?: number) => {
    navigate(`/Business`, { state: { card, imgIndex } });
  }, [navigate]);

  /* ✅ sidebar toggle */
  const toggleSidebar = useCallback(() => {
    setSidebarOpen((prev) => !prev);
  }, []);

  /* ✅ memoized filters */
  const smallCards = useMemo(() => cards.filter((c) => c.type === "small"), [cards]);
  const featuredCards = useMemo(() => cards.filter((c) => c.type === "featured"), [cards]);

  const sidebarItems = [
    { icon: Shield, label: "Elite Partners" },
    { icon: Zap, label: "Immediate Fit" },
    { icon: Calendar, label: "Flexible Availability" },
    { icon: Lock, label: "Safe & Secured" },
    { icon: Headphones, label: "24/7 Support" },
    { icon: BadgeCheck, label: "Verified Profiles" },
    { icon: CreditCard, label: "Easy Payment" },
  ];

  const getSubText = (label: string) => {
    switch (label) {
      case "Elite Partners": return "Top rated professionals";
      case "Immediate Fit": return "Instant booking available";
      case "Flexible Availability": return "Schedule at your convenience";
      case "Safe & Secured": return "Your data is protected";
      case "24/7 Support": return "Always here to help";
      case "Verified Profiles": return "100% trusted users";
      case "Easy Payment": return "Quick & secure checkout";
      default: return "";
    }
  };

  return (
    <section className="w-full py-3">
      <Topcompo />

      <div className="w-[97%] mx-auto flex gap-3 md:gap-4 lg:gap-7 h-[calc(100vh-120px)]">

   <div
  onClick={toggleSidebar}
  className={`rounded-3xl lg:p-4 sm:p-0  transition-all duration-300
  w-[60px] sm:w-[70px]
  ${sidebarOpen ? "md:w-[260px]" : "md:w-[80px]"}
  bg-[#F4F7F9] h-[70%] shadow-[0_10px_40px_rgba(0,0,0,0.08)]`}
>

          

          <div className="flex flex-col gap-2">
            {sidebarItems.map((item, i) => {
              const Icon = item.icon;
              const isActive = activeFilter === item.label;

              return (
                <button
                  key={i}
                  onClick={() => setActiveFilter(item.label)}
                  className={`flex items-center gap-3 p-1 rounded-2xl transition-all ${
                    isActive
                      ? "bg-blue-50 shadow-[0_0_20px_rgba(42,136,191,0.35)]"
                      : "bg-white hover:bg-gray-50"
                  }`}
                >
                  <div className={`w-10 h-10 flex items-center justify-center rounded-full ${
                    isActive ? "bg-[#2A88BF] text-white" : "bg-gray-100 text-gray-600"
                  }`}>
                    <Icon size={18} />
                  </div>

                  {sidebarOpen && (
                    <div className="hidden md:flex flex-col items-start">
                      <span className="text-[13px] font-semibold text-[#006397]">
                        {item.label}
                      </span>
                      <span className="text-[9px] text-gray-500 leading-tight">
                        {getSubText(item.label)}


                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex-1 overflow-y-auto pr-2 scroll-smooth will-change-transform transform-gpu">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="flex flex-col gap-4">
              {smallCards.map((card) => (
                <SmallCard key={card.id} card={card} onNavigate={handleNavigate} />
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {featuredCards.map((card) => (
                <FeaturedCard key={card.id} card={card} onNavigate={handleNavigate} />
              ))}
            </div>
          </div>

          <Exploreeventcards />
        </div>
      </div>
    </section>
  );
}