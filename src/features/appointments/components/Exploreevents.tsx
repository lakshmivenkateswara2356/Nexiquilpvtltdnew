"use client";

import {
  useEffect,
  useState,
  memo,
  useCallback,
  useMemo,
} from "react";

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

import { useAuth } from "../../../core/Context/AuthContext";
import Tilecomp from "./Tilescomp";

import Exploreeventcards from "../../appointments/components/Explorealleventcards";
import Topcompo from "../../appointments/components/topcomophome";
import { getHomeData } from "../../../core/api/homeApi";

import ELiteimage from "../../../Assets/Appointment/lawyercard.png";
import Itimages from "../../../Assets/Appointment/tech.png";
import DoctorImages from "../../../Assets/Appointment/doctorcard.png";

/* ================= SMALL CARD ================= */

const SmallCard = memo(
  ({ card, onNavigate }: any) => (
    <div
      className="
        bg-[#F8F8F8]
        flex justify-between
        rounded-[28px]
        h-[140px]
        pl-5 py-1
        shadow-lg
        
        border border-sm
        hover:shadow-[400px]
        transition
      "
    >
      <div>
        <span className="text-[10px] bg-black text-white px-2 py-1 rounded-full">
          {card.tag}
        </span>

        <h3 className="mt-0 text-[20px] font-[300] text-gray-800">
          {card.title}
        </h3>

        <p className="text-[13px] text-black -mt-[2px]">
          {card.location}
        </p>

        <p className="text-[10px] text-gray-500">
          STARTING FROM
        </p>

        <p className="text-[35px] font-semibold -mt-[6px] text-gray-900">
          ₹{card.price}
        </p>
      </div>

      <div className="flex gap-1  mr-[7px]">
        {card.images?.map(
          (img: string, i: number) => (
            <div
              key={i}
              onClick={() =>
                onNavigate(card, i)
              }
              className="
                relative
                w-[99px]
                h-[130px]
               
                rounded-[28px]
                overflow-hidden
                cursor-pointer
                group
                transition-all
                duration-500
                ease-out
                hover:shadow-[0_0_15px_rgb(99,180,226),0_0_10px_rgb(155,206,234)]
              "
            >
              <img
                loading="lazy"
                src={img}
                className="
                  w-full h-full
                  object-cover
                  group-hover:scale-105
                  transition
                "
              />

              <div className="absolute flex items-center top-1 left-4 z-10">
                <span className="text-[8px] bg-[#2A88BF]/70 text-white px-4 py-[2px] rounded-full backdrop-blur-sm">
                  {card.serviceTypes?.[i] || card.serviceType}
                </span>
              </div>

              <div className="absolute inset-0 flex items-center justify-center mt-[80px] z-0">
                <div
                  className="
                    text-[9px]
                    px-4 py-[4px]
                    rounded-full
                    bg-white/85
                    backdrop-blur-md
                    text-black
                    font-medium
                    flex items-center justify-center
                    gap-1
                    group-hover:bg-black
                    group-hover:text-white
                    transition-all
                    duration-300
                    shadow-sm
                  "
                >
                  Visit →
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
          )
        )}
      </div>
    </div>
  )
);

/* ================= MAIN PAGE ================= */

export default function ExploreEvents() {
  const [cards, setCards] = useState<any[]>([]);

  const [activeFilter, setActiveFilter] =
    useState("ELITE PARTNERS");

  const [sidebarOpen, setSidebarOpen] =
    useState(true);

  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    async function loadHomeCards() {
      try {
        const homeData = await getHomeData();
        const discovery = homeData?.discoverySections || {};

        const localItems = discovery.servicesNearYou || [];
        const topItems = discovery.topPicks || [];

        // Build "Local services" card from localItems
        const localServicesCard = {
          id: "local-1",
          type: "small",
          title: "Local services",
          location: localItems[0]?.location || (localItems[0]?.distanceInKm ? `${localItems[0].distanceInKm} km away` : "Jaipur"),
          price: localItems.length > 0 ? Math.min(...localItems.map((item: any) => item.minPrice || item.price || 500)) : 500,
          tag: "Verified",
          serviceType: localItems[0]?.subCategoryName || localItems[0]?.categoryName || "Lawyer",
          serviceTypes: localItems.map((item: any) => item.subCategoryName || item.categoryName || "Service"),
          rating: localItems[0]?.averageRating || 4.7,
          backgroundImage: localItems[0]?.primaryImageUrl || ELiteimage,
          profileImage: localItems[0]?.primaryImageUrl || ELiteimage,
          images: localItems.length > 0 ? localItems.map((item: any) => item.primaryImageUrl || ELiteimage) : [ELiteimage, DoctorImages],
          rawServices: localItems,
        };

        // Build "Top rated profiles" card from topItems
        const topRatedCard = {
          id: "top-1",
          type: "small",
          title: "Top rated profiles",
          location: topItems[0]?.location || (topItems[0]?.distanceInKm ? `${topItems[0].distanceInKm} km away` : "Jaipur"),
          price: topItems.length > 0 ? Math.min(...topItems.map((item: any) => item.minPrice || item.price || 400)) : 400,
          tag: "Popular",
          serviceType: topItems[0]?.subCategoryName || topItems[0]?.categoryName || "Software",
          serviceTypes: topItems.map((item: any) => item.subCategoryName || item.categoryName || "Service"),
          rating: topItems[0]?.averageRating || 4.8,
          backgroundImage: topItems[0]?.primaryImageUrl || Itimages,
          profileImage: topItems[0]?.primaryImageUrl || Itimages,
          images: topItems.length > 0 ? topItems.map((item: any) => item.primaryImageUrl || Itimages) : [Itimages, DoctorImages],
          rawServices: topItems,
        };

        setCards([localServicesCard, topRatedCard]);
      } catch (err) {
        console.error("Error loading home cards:", err);
      }
    }

    loadHomeCards();
  }, []);

  /* ================= NAVIGATE ================= */

 const handleNavigate = useCallback(
  (card: any, imgIndex?: number) => {
    if (!isAuthenticated) {
      navigate("/auth");
      return;
    }

    const idx = imgIndex ?? 0;
    const targetService = card.rawServices?.[idx] || card;

    navigate("/Business", {
      state: {
        card: {
          ...card,
          id: targetService.serviceId || targetService.id || card.id,
          title: targetService.serviceName || targetService.title || card.title,
          name: targetService.businessName || targetService.name || card.name,
          category: targetService.categoryName || targetService.category || card.category,
          price: targetService.minPrice || targetService.price || card.price,
          location: targetService.location || (targetService.distanceInKm ? `${targetService.distanceInKm} km away` : card.location),
          coverImage: targetService.primaryImageUrl || targetService.image || card.backgroundImage || card.images?.[idx],
          profileImage: targetService.primaryImageUrl || targetService.image || card.profileImage || card.images?.[idx],
        },
        imgIndex: idx,
      },
    });
  },
  [navigate, isAuthenticated]
);

  const toggleSidebar = useCallback(() => {
    setSidebarOpen((prev) => !prev);
  }, []);

  const smallCards = useMemo(
    () =>
      cards.filter(
        (c) => c.type === "small"
      ),
    [cards]
  );

 

  const sidebarItems = [
    {
      icon: Shield,
      label: "ELITE PARTNERS",
    },
    {
      icon: Zap,
      label: "IMMEDIATE FIT",
    },
    {
      icon: Calendar,
      label:
        "FLEXIBLE AVAILABILITY",
    },
    {
      icon: Lock,
      label: "SAFE & SECURED",
    },
    {
      icon: Headphones,
      label: "24/7 SUPPORT",
    },
    {
      icon: BadgeCheck,
      label:
        "VERIFIED PROFILES",
    },
    {
      icon: CreditCard,
      label: "Easy Payment",
    },
  ];

  const getSubText = (
    label: string
  ) => {
    switch (label) {
      case "ELITE PARTNERS":
        return "Top rated professionals";

      case "IMMEDIATE FIT":
        return "Instant booking available";

      case "FLEXIBLE AVAILABILITY":
        return "Schedule at your convenience";

      case "SAFE & SECURED":
        return "Your data is protected";

      case "24/7 SUPPORT":
        return "Always here to help";

      case "VERIFIED PROFILES":
        return "100% trusted users";

      case "Easy Payment":
        return "Quick & secure checkout";

      default:
        return "";
    }
  };

  return (
    <section className="w-full py-3">
      <Topcompo />

      <div
        className="
          w-[97%]
          mx-auto
          flex
          gap-3 md:gap-4 lg:gap-7
          min-h-[calc(100vh-120px)]
        "
      >
        {/* SIDEBAR */}

        <div
          onClick={toggleSidebar}
          className={`
            rounded-[40px]
            lg:px-4 lg:py-3
            sm:p-0
            
            transition-all duration-300
            w-[60px] sm:w-[70px]
            ${
              sidebarOpen
                ? "md:w-[260px]"
                : "md:w-[70px]"
            }
            bg-[#BFC7D2]/65
            h-[66%]
          `}
        >
          <div className="flex flex-col gap-2">
            {sidebarItems.map(
              (item, i) => {
                const Icon =
                  item.icon;

                const isActive =
                  activeFilter ===
                  item.label;

                return (
                  <button
                    key={i}
                    onClick={() =>
                      setActiveFilter(
                        item.label
                      )
                    }
                    className={`
                      flex items-center gap-3
                      p-[9px]
                      rounded-[15px]
                      transition-all
                      ${
                        isActive
                          ? "bg-white shadow-[0_0_15px_rgb(99,180,226),0_0_10px_rgb(155,206,234)]"
                          : "bg-white hover:bg-gray-50"
                      }
                    `}
                  >
                    <div
                      className="
                        w-7 h-7
                        flex items-center justify-center
                        rounded-full
                        bg-[#2A88BF]/15
                        text-[#006397]
                      "
                    >
                      <Icon size={15} />
                    </div>

                    {sidebarOpen && (
                      <div className="hidden md:flex flex-col items-start">
                        <span className="text-[12px] font-bold text-[#006397]">
                          {item.label}
                        </span>

                        <span className="text-[9px] text-gray-500 leading-tight">
                          {getSubText(
                            item.label
                          )}
                        </span>
                      </div>
                    )}
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* RIGHT */}

        <div className="flex-1 overflow-y-auto pr-2 max-h-screen">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* LEFT SMALL CARDS */}

            <div className="flex flex-col gap-4">
              {smallCards.map(
                (card) => (
                  <SmallCard
                    key={card.id}
                    card={card}
                    onNavigate={
                      handleNavigate
                    }
                  />
                )
              )}
            </div>

            {/* RIGHT TILE COMPONENT */}

            <Tilecomp
             
              onNavigate={
                handleNavigate
              }
            />
          </div>

          <Exploreeventcards />
        </div>
      </div>
    </section>
  );
}