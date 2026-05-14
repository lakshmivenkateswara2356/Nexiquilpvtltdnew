"use client";

import { memo } from "react";
import {
  Phone,
  Video,
  User,
  CalendarDays,
  Clock,
  Zap,
  BadgeCheck,
} from "lucide-react";

type Profile = {
  id?: string;
  businessName?: string;
  ownerName?: string;
  image?: string;
  rating?: number;
  reviews?: number;
  bookings?: number;
  experience?: string;
  response?: string;
  active?: boolean;
  services?: {
    phone?: boolean;
    virtual?: boolean;
    inPerson?: boolean;
  };
};

function BusinessProfileCard({ profile }: { profile?: Profile }) {
  if (!profile) return null;

  const services = profile.services ?? {};

  return (
    <>
      {/* Animation Style */}
      <style>
        {`
          @keyframes rotateBorder {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }

         
          .animated-avatar-ring {
            position: absolute;
            inset: -3px;
            border-radius: 999px;
            background: conic-gradient(
              from 0deg,
             
              #7dd3fc,
              #38bdf8,
              #60a5fa,
              #ffffff
            );
            animation: rotateBorder 4s linear infinite;
            z-index: 0;
          }

          .avatar-glow {
            animation: pulseGlow 2.5s ease-in-out infinite;
          }
        `}
      </style>

      <div
        className="
        relative w-full sm:w-[440px]
        rounded-[24px] sm:rounded-[28px]
        backdrop-blur-[10px]
        bg-[#3498DB]/40
        border border-white/30
        shadow-[0_12px_40px_rgba(0,0,0,0.25)]
        pt-16 sm:pt-20 pb-5 sm:pb-6 px-4 sm:px-5
        text-center
        transform-gpu
        will-change-transform
        isolate
      "
        style={{
          WebkitBackdropFilter: "blur(10px)",
          backfaceVisibility: "hidden",
        }}
      >
        {/* Avatar */}
        <div className="absolute -top-[55px] sm:-top-[73px] left-1/2 -translate-x-1/2">
          <div className="relative avatar-glow">
            {/* Animated Border */}
            <div className="animated-avatar-ring" />

            {/* Profile Image */}
            <div className="relative z-10 rounded-full p-[4px] bg-white">
              <img
                src={profile.image || "https://via.placeholder.com/200"}
                loading="lazy"
                alt="profile"
                onError={(e: any) => {
                  e.currentTarget.src =
                    "https://via.placeholder.com/200";
                }}
                className="
                  w-[90px] h-[90px]
                  sm:w-[120px] sm:h-[120px]
                  rounded-full
                  object-cover
                  bg-white
                "
              />
            </div>

            {/* Active Dot */}
            <span
              className={`absolute bottom-2 right-[80px] z-20 w-3 h-3 sm:w-4 sm:h-4 rounded-full border-2 border-white ${
                profile.active ? "bg-green-500" : "bg-red-500"
              }`}
            />
          </div>
        </div>

        {/* Business Name */}
        <h2 className="text-white text-[18px] sm:text-[22px] mt-[-39px] sm:mt-[-20px] font-bold leading-tight">
          {profile.businessName || "Business Name"}
        </h2>

        {/* Owner */}
        <h2 className="text-white/90 text-xs sm:text-sm italic mt-1 flex items-center justify-center gap-1">
          {profile.ownerName || "Owner"}
          <BadgeCheck className="w-4 h-4 sm:w-5 sm:h-5 text-sky-200" />
        </h2>

        {/* Rating */}
        <div className="mt-1 flex justify-center items-end gap-1">
          <span className="text-white text-2xl sm:text-3xl font-bold">
            {profile.rating ?? 0}
          </span>

          <span className="text-white/90 text-xs sm:text-sm flex items-center">
            ({profile.reviews ?? 0}
            <span className="ml-1">Reviews</span>)
          </span>
        </div>

        {/* Services */}
        <div className="flex justify-center gap-2 sm:gap-3 mt-3">
          {services.phone === true && (
            <ServiceBox icon={<Phone size={16} />} label="phone" />
          )}

          {services.virtual === true && (
            <ServiceBox icon={<Video size={16} />} label="virtual" />
          )}

          {services.inPerson === true && (
            <ServiceBox icon={<User size={16} />} label="in-person" />
          )}
        </div>

        {/* Stats */}
        <div
          className="
          mt-4
          rounded-xl sm:rounded-2xl
          backdrop-blur-md
          bg-white/50
          border border-white/30
          py-2 sm:py-3 px-3 sm:px-4
          flex justify-around
          transform-gpu
        "
        >
          <Stat
            icon={<CalendarDays size={16} />}
            value={profile.bookings ?? 0}
            label="Bookings"
          />

          <Stat
            icon={<Clock size={16} />}
            value={profile.experience || "-"}
            label="Experience"
          />

          <Stat
            icon={<Zap size={16} />}
            value={profile.response || "-"}
            label="Response"
          />
        </div>

        {/* Status */}
        <div className="flex justify-center items-center gap-2 mt-3">
          <span
            className={`w-2 h-2 rounded-full ${
              profile.active ? "bg-green-500" : "bg-red-500"
            }`}
          />

          <span className="text-white text-[11px] sm:text-xs">
            {profile.active ? "Active Now" : "Offline"}
          </span>
        </div>
      </div>
    </>
  );
}

/* ================= COMPONENTS ================= */

const ServiceBox = memo(
  ({ icon, label }: { icon: React.ReactNode; label: string }) => (
    <div
      className="
      bg-white rounded-lg sm:rounded-xl
      w-[55px] h-[55px]
      sm:w-[65px] sm:h-[65px]
      flex flex-col items-center justify-center
      shadow-lg
      hover:scale-105
      transition-all duration-300
    "
    >
      {icon}
      <p className="text-[10px] sm:text-[12px] mt-1 capitalize">
        {label}
      </p>
    </div>
  )
);

ServiceBox.displayName = "ServiceBox";

const Stat = memo(
  ({
    icon,
    value,
    label,
  }: {
    icon: React.ReactNode;
    value: any;
    label: string;
  }) => (
    <div className="flex flex-col items-center text-black">
      {icon}

      <h1 className="font-bold text-xs sm:text-sm">
        {value}
      </h1>

      <p className="text-[9px] sm:text-[10px] opacity-70">
        {label}
      </p>
    </div>
  )
);

Stat.displayName = "Stat";

export default memo(BusinessProfileCard);