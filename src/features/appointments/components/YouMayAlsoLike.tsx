"use client";

import {
  Heart,
  MapPin,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const services = [
  {
    id: 1,
    title: "Beautician",
    name: "K. Snehitha",
    category: "HAIRCUTS & SHAVES",
    location: "Banjara Hills, Hyderabad",
    price: "₹500",
    rating: 4.7,
    tag: "Home-visit",
    isActive: true,
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
    avatar:
      "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 2,
    title: "Beautician",
    name: "K. Snehitha",
    category: "HAIRCUTS & SHAVES",
    location: "Banjara Hills, Hyderabad",
    price: "₹500",
    rating: 4.7,
    tag: "Home-visit",
    isActive: false,
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
    avatar:
      "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    title: "Attorney & Law Services",
    name: "Adv. Priya Sharma",
    category: "LEGAL SERVICES",
    location: "Banjara Hills, Hyderabad",
    price: "₹500",
    rating: 4.7,
    tag: "Virtual",
    isActive: true,
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",
    avatar:
      "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    id: 4,
    title: "Attorney & Law Services",
    name: "Adv. Priya Sharma",
    category: "LEGAL SERVICES",
    location: "Banjara Hills, Hyderabad",
    price: "₹500",
    rating: 4.7,
    tag: "Virtual",
    isActive: false,
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",
    avatar:
      "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    id: 6,
    title: "Attorney & Law Services",
    name: "Adv. Priya Sharma",
    category: "LEGAL SERVICES",
    location: "Banjara Hills, Hyderabad",
    price: "₹500",
    rating: 4.7,
    tag: "Virtual",
    isActive: true,
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",
    avatar:
      "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

type YouMayAlsoLikeItem = {
  id: number;
  title: string;
  name: string;
  category: string;
  location: string;
  price: string;
  rating: number;
  tag: string;
  isActive: boolean;
  image: string;
  avatar: string;
};

function ServiceCard({ item }: { item: YouMayAlsoLikeItem }) {
  const navigate = useNavigate();

  /* =========================
     NAVIGATE
  ========================= */

  const handleNavigate = () => {
    console.log(
      "NAVIGATING TO BUSINESS:",
      item.id
    );

    navigate(`/Business/${item.id}`, {
      state: {
        card: item,
      },
    });
  };

  return (
    <div
      onClick={handleNavigate}
      className="
        group
        relative
        rounded-[30px]
        overflow-hidden
        transition-all
        duration-300
        hover:shadow-[0_0_30px_rgba(59,130,246,0.25)]
        flex-shrink-0
        cursor-pointer
      "
    >
      {/* Image */}

      <img
        src={item.image}
        alt={item.title}
        className="
          w-[285px]
          h-[300px]
          rounded-[30px]
          object-cover
        "
      />

      {/* Overlay */}

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

      {/* Top */}

      <div className="absolute top-3 left-3 right-3 flex justify-between items-center">
        <span className="text-[9px] tracking-widest text-white/80 border border-white/30 px-2 py-1 rounded-full backdrop-blur">
          {item.category}
        </span>

        <button
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="
            bg-white/90
            hover:bg-white
            transition
            p-2
            rounded-full
          "
        >
          <Heart className="w-3 h-3 text-black" />
        </button>
      </div>

      {/* Bottom */}

      <div className="absolute bottom-0 w-full p-4 text-white rounded-t-[20px] backdrop-blur-[10px] bg-white/10">
        <div className="flex items-center gap-2 mb-2">
          {/* Avatar + Status */}

          <div className="relative">
            <img
              src={item.avatar}
              className="
                w-9
                h-9
                rounded-full
                border-2
                -mt-8
                border-white
              "
            />

            {/* Status Dot */}

            <span
              className={`absolute bottom-0 left-2 w-2 h-2 rounded-full border-2 border-white ${
                item.isActive
                  ? "bg-green-500"
                  : "bg-red-500"
              }`}
            />
          </div>

          <span className="ml-auto text-[10px] bg-white text-black px-2 py-0.5 rounded-md font-medium">
            ⭐ {item.rating}
          </span>
        </div>

        <div className="text-[11px] leading-tight">
          <p className="font-medium">
            {item.title}
          </p>

          <p className="text-white/70 py text-[10px]">
            {item.name}
          </p>
        </div>

        <div className="flex justify-between items-center text-[10px] text-white">
          <p className="flex items-center gap-1">
            <MapPin
              size={12}
              className="text-[#7C0002]"
            />

            {item.location}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-[9px] text-white/60">
              Price starts
            </p>

            <p className="text-[22px] font-bold">
              {item.price}
            </p>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={(e) => {
                e.stopPropagation();

                handleNavigate();
              }}
              className="
                w-8
                h-8
                flex
                items-center
                justify-center
                rounded-full
                border
                border-white
                hover:bg-white
                hover:text-black
                transition
              "
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function YouMayAlsoLike({
  data = services,
}) {
  return (
    <section className="px-[50px] py-16 bg-white">
      {/* Header */}

      <div className="text-center max-w-xl mx-auto mb-10">
        <h2 className="text-3xl font-semibold text-gray-900">
          You Might Also Like
        </h2>

        <p className="text-gray-500 text-sm mt-3 leading-relaxed">
          Discover our top picks tailored for
          you.
        </p>
      </div>

      {/* Scroll */}

      <div className="flex gap-4 overflow-x-auto scrollbar-hide px-6">
        {data.map((item) => (
          <ServiceCard
            key={item.id}
            item={item}
          />
        ))}
      </div>
    </section>
  );
}