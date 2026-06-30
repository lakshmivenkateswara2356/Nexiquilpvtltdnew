import { Service } from "../services/service";

import {
  MapPin,
  HomeIcon,
  Heart,
  ArrowRight,
  Video,
  Laptop,
} from "lucide-react";

import { useState, useEffect } from "react";
import { useAuth } from "../../../core/Context/AuthContext";

import { useNavigate } from "react-router-dom";

interface Props {
  data?: Service;
}

export default function ServiceCard({
  data,
}: Props) {
  const [fav, setFav] = useState(false);

  const navigate = useNavigate();
const { isAuthenticated } = useAuth();

  if (!data) return null;

  const isActive = data.isActive ?? true;

  useEffect(() => {
    console.log("FULL DATA:", data);
  }, [data]);

  /* =========================
     HANDLE MEETING TYPES
  ========================= */

  let rawTypes: any =
    data.meetingTypes ||
    data.meetingType ||
    data.tags ||
    data.tag ||
    [];

  let meetingTypes: string[] = [];

  if (Array.isArray(rawTypes)) {
    meetingTypes = rawTypes;
  } else if (typeof rawTypes === "string") {
    meetingTypes = rawTypes.split(",");
  }

  if (meetingTypes.length === 0) {
    meetingTypes = ["Home Visit"];
  }

  meetingTypes = meetingTypes
    .map((t) => t.trim())
    .filter(Boolean);

  /* =========================
     ICON HELPER
  ========================= */

  const getIcon = (type: string) => {
    const t = type.toLowerCase();

    if (t.includes("home")) {
      return <HomeIcon size={10} />;
    }

    if (t.includes("video")) {
      return <Video size={10} />;
    }

    if (
      t.includes("virtual") ||
      t.includes("online")
    ) {
      return <Laptop size={10} />;
    }

    return <HomeIcon size={10} />;
  };

  /* =========================
     HANDLE NAVIGATION
  ========================= */

  const handleNavigate = () => {
  console.log("CARD CLICKED");

  if (!isAuthenticated) {
    console.log(
      "USER NOT LOGGED IN - REDIRECTING TO LOGIN"
    );

    navigate("/auth");
    return;
  }

  console.log(
    "USER LOGGED IN - OPENING BUSINESS PROFILE"
  );

  navigate(`/Business/${data.id}`, {
    state: {
      card: data,
    },
  });
};
  return (
    <div
      onClick={handleNavigate}
      className="
        group
        relative
        w-[220px]
h-[270px]
        rounded-[40px]
        overflow-hidden
        cursor-pointer
        hover:shadow-[0_0_15px_rgb(99,180,226),0_0_10px_rgb(155,206,234)]
        transition-all duration-500
      "
    >
      {/* IMAGE */}

      <img
        src={data.image}
        alt={data.title}
        className="
          absolute
          w-full
          h-full
          object-cover
          group-hover:scale-105
          transition-transform
          duration-700
        "
      />

      {/* OVERLAY */}

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      {/* CATEGORY */}

      <div className="absolute top-3 left-3 z-20">
        <span className="text-[10px] uppercase bg-white/40 border border-white/20 backdrop-blur-md px-3 py-[3px] rounded-full text-white">
          {data.category}
        </span>
      </div>

      {/* FAVORITE */}

      <div className="absolute top-3 right-3 z-20">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setFav(!fav);
          }}
          className={`
            relative
            w-10
            h-10
            rounded-full
            flex
            items-center
            justify-center
            backdrop-blur-md
            border
            border-white/40
            transition-all
            duration-300
            overflow-hidden

            ${
              fav
                ? "bg-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.6)] scale-110"
                : "bg-white/80 hover:scale-105"
            }
          `}
        >
          {fav && (
            <span className="absolute inset-0 rounded-full animate-ping bg-red-400/30" />
          )}

          <Heart
            size={18}
            className={`
              relative
              z-10
              transition-all
              duration-300

              ${
                fav
                  ? "fill-red-500 text-red-500 scale-125"
                  : "text-black"
              }
            `}
          />
        </button>
      </div>

      {/* CONTENT */}

      <div className="relative z-10 h-full flex flex-col justify-end text-white">
        <div className="absolute bottom-0  w-full h-[130px] backdrop-blur-[10px]" />

        {/* PROFILE */}

        <div className="absolute bottom-[115px] left-4 z-20">
          <div className="flex justify-between items-center gap-[109px]">
            <img
              src={`https://randomuser.me/api/portraits/women/${
                data.id + 10
              }.jpg`}
              alt={data.name}
              className="
                w-[40px]
                h-[40px]
                rounded-full
                border-2
                border-white
                shadow-md
                object-cover
              "
            />

            <div className="flex items-center gap-1 mt-[20px] px-2 py-[2px] bg-white text-black text-[10px] rounded">
              ⭐ {data.rating}
            </div>
          </div>

          <span
            className={`
              absolute
              bottom-2
              left-1
              w-2
              h-2
              rounded-full
              border-2
              border-white

              ${
                isActive
                  ? "bg-green-500"
                  : "bg-red-500"
              }
            `}
          />
        </div>

        {/* MAIN */}

        <div className="relative px-4 pb-3 mt-[160px] flex justify-between items-start gap-2">
          <div className="flex flex-col gap-1 flex-1 min-w-0">
            <h2 className="text-[13px] font-semibold w-[auto]  overflow-hidden whitespace-nowrap text-ellipsis">
              {data.title}
            </h2>

            <p
              className="text-[10px] text-white/90"
              title={data.name}
            >
              {data.name}
            </p>

            <div className="flex items-center gap-1 text-[10px]">
              <MapPin
                size={12}
                color="#7C0002"
              />

              {data.location}
            </div>

            <div className="mt-0">
              <p className="text-[9px] text-white/80">
                Price starts from
              </p>

              <p className="text-[20px] font-bold leading-none">
                ₹{data.price}
              </p>
            </div>
          </div>

          {/* TAGS */}

          <div className="flex flex-col items-end gap-1 max-h-[80px] mt-[10px] overflow-y-auto no-scrollbar">
            {meetingTypes.map(
              (type, i) => (
                <span
                  key={i}
                  className="
                    bg-white
                    text-black
                    px-2
                    py-[1px]
                    rounded-full
                    text-[9px]
                    flex
                    items-center
                    gap-1
                    whitespace-nowrap
                  "
                >
                  {getIcon(type)}

                  {type}
                </span>
              )
            )}
          </div>
        </div>

        {/* ARROW */}

        <div
          className="
            absolute
            bottom-3
            right-3
            w-8
            h-8
            rounded-full
            border
            border-white/40
            flex
            items-center
            justify-center
            group-hover:bg-white
            group-hover:text-black
            transition-all
            duration-300
          "
        >
          <ArrowRight size={12} />
        </div>
      </div>
    </div>
  );
}