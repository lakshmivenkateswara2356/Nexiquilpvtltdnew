"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Personimg from "../../../Assets/Appointment/personimg.png";

interface Notification {
  id: number;
  name: string;
  role: string;
  time: string;
  weather: string;
  location: string;
  type: string;
  image: string;
}

export default function NotificationStack() {
  const [data, setData] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  /* ================= FETCH ================= */

  const fetchNotifications = async () => {
    await new Promise((res) =>
      setTimeout(res, 500)
    );

    const dummyData: Notification[] = [
      {
        id: 1,
        name: "Marcus Thorne",
        role: "Senior Design Curator",
        time: "Today, 2:00 PM",
        weather: "54°F, Cloudy",
        location: "Oakland, CA",
        type: "VIRTUAL",
        image: Personimg,
      },

      {
        id: 2,
        name: "Elena Rodriguez",
        role: "Executive Stylist",
        time: "Oct 24, 10:30 AM",
        weather: "68°F, Clear Sky",
        location: "Beverly Hills, CA",
        type: "HOME VISIT",
        image: Personimg,
      },

      {
        id: 3,
        name: "Marcus Thorne",
        role: "Senior Design Curator",
        time: "Today, 4:00 PM",
        weather: "54°F, Cloudy",
        location: "Oakland, CA",
        type: "VIRTUAL",
        image: Personimg,
      },
    ];

    setData(dummyData);
    setLoading(false);
  };

  useEffect(() => {
    fetchNotifications();

    const interval = setInterval(() => {
      fetchNotifications();
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const isCompact = data.length >= 3;

  /* ================= LOADING ================= */

  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="
              h-[95px]
              rounded-[30px]
              bg-white/30
              animate-pulse
              backdrop-blur-md
            "
          />
        ))}
      </div>
    );
  }

  return (
    <div className="w-full max-w-md flex flex-col gap-4 overflow-hidden relative">
      <AnimatePresence>
        {data.map((item, index) => (
          <motion.div
            key={item.id}

            /* START FROM SMALL BALL IN BOTTOM CORNER */
            initial={{
              opacity: 0,
              scale: 0.04,
              x: 240,
              y: 260,
              borderRadius: "999px",
              width: 26,
              height: 26,
              filter: "blur(18px)",
            }}

            /* GROW + MOVE TO POSITION */
            animate={{
              opacity: 1,
              scale: 1,
              x: 0,
              y: 0,
              borderRadius: "30px",
              width: "100%",
              height: "auto",
              filter: "blur(0px)",
            }}

            exit={{
              opacity: 0,
              scale: 0.1,
              x: 180,
              y: 180,
              filter: "blur(12px)",
            }}

            transition={{
              duration: 1.8,
              delay: index * 0.18,
              ease: [0.16, 1, 0.3, 1],
            }}

            whileHover={{
              y: -4,
              scale: 1.015,
            }}

            className={`
              relative
              overflow-hidden
              bg-white/80
              backdrop-blur-2xl
              border border-white/50
              shadow-[0_14px_50px_rgba(0,0,0,0.16)]

              ${
                isCompact
                  ? "p-3 flex items-center gap-3"
                  : "p-5"
              }
            `}
          >
            {/* PREMIUM BACKGROUND */}
            <div
              className="
                absolute inset-0
                bg-gradient-to-br
                from-white/60
                via-white/10
                to-sky-100/50
              "
            />

            {/* FLOATING LIGHT */}
            <motion.div
              animate={{
                x: ["-140%", "250%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
              className="
                absolute
                top-0
                left-0
                w-[140px]
                h-full
                bg-white/30
                blur-3xl
                rotate-12
              "
            />

            {/* LEFT SIDE */}
            <div className="flex items-center gap-3 flex-1 relative z-10">
              {/* PROFILE IMAGE */}
              <motion.div
                initial={{
                  scale: 0,
                  rotate: -180,
                }}
                animate={{
                  scale: 1,
                  rotate: 0,
                }}
                transition={{
                  delay: 0.7 + index * 0.1,
                  duration: 0.9,
                  type: "spring",
                }}
                className="relative"
              >
                {/* GLOW */}
                <div
                  className="
                    absolute inset-0
                    rounded-full
                    bg-sky-400/40
                    blur-lg
                    scale-125
                  "
                />

                <img
                  src={item.image}
                  alt={item.name}
                  className={`
                    relative
                    rounded-full
                    object-cover
                    border-[3px] border-white
                    shadow-xl

                    ${
                      isCompact
                        ? "w-12 h-12"
                        : "w-16 h-16"
                    }
                  `}
                />

                {/* ONLINE DOT */}
                <motion.div
                  animate={{
                    scale: [1, 1.4, 1],
                    opacity: [1, 0.6, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                  className="
                    absolute
                    bottom-0
                    right-0
                    w-3 h-3
                    rounded-full
                    bg-green-500
                    border-2 border-white
                  "
                />
              </motion.div>

              {/* DETAILS */}
              <div>
                <h3 className="font-semibold text-[14px] text-gray-900">
                  {item.name}
                </h3>

                <p className="text-[11px] text-gray-500">
                  {item.role}
                </p>

                {!isCompact && (
                  <div className="text-[11px] mt-2 text-gray-600 space-y-1">
                    <p>📅 {item.time}</p>

                    <p>☀️ {item.weather}</p>

                    <p>📍 {item.location}</p>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex flex-col items-end gap-2 relative z-10">
              <span
                className="
                  text-[10px]
                  bg-black
                  text-white
                  px-3 py-[5px]
                  rounded-full
                  tracking-wide
                  shadow-lg
                "
              >
                {item.type}
              </span>

              <motion.button
                whileHover={{
                  scale: 1.06,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className="
                  bg-black
                  text-white
                  text-[11px]
                  px-4 py-[7px]
                  rounded-full
                  shadow-xl
                  font-medium
                "
              >
                RESCHEDULE
              </motion.button>
            </div>

            {/* TOP LIGHT DOT */}
            <motion.div
              animate={{
                scale: [1, 1.6, 1],
                opacity: [1, 0.4, 1],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
              }}
              className="
                absolute
                top-3
                right-3
                w-2 h-2
                rounded-full
                bg-sky-400
                shadow-[0_0_18px_#38bdf8]
              "
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}