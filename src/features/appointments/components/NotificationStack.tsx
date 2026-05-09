"use client";

import { useEffect, useState } from "react";
import Personimg from "../../../Assets/Appointment/personimg.png"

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

  // 🔥 Dummy API (simulate backend)
  const fetchNotifications = async () => {
    // simulate network delay
    await new Promise((res) => setTimeout(res, 500));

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

  // 🔥 Real-time simulation (polling)
  useEffect(() => {
    fetchNotifications();

    const interval = setInterval(() => {
      fetchNotifications(); // later replace with real API
    }, 8000); // refresh every 8 sec

    return () => clearInterval(interval);
  }, []);

  const isCompact = data.length >= 3;

  // 🔥 Loading UI
  if (loading) {
    return (
      <div className="text-white text-sm animate-pulse">
        Loading notifications...
      </div>
    );
  }

  return (
    <div className="w-full max-w-md flex flex-col gap-3">
      {data.map((item) => (
        <div
          key={item.id}
          className={`
            bg-white/90 backdrop-blur-md text-black
            rounded-2xl shadow-lg transition-all
            ${isCompact ? "p-3 flex items-center gap-3" : "p-5"}
          `}
        >
          {/* LEFT */}
          <div className="flex items-center gap-3 flex-1">
            <img
              src={item.image}
              className={`rounded-full object-cover ${
                isCompact ? "w-10 h-10" : "w-14 h-14"
              }`}
            />

            <div>
              <h3 className="font-semibold text-sm">{item.name}</h3>
              <p className="text-xs text-gray-500">{item.role}</p>

              {!isCompact && (
                <div className="text-xs mt-1 text-gray-600 space-y-1">
                  <p>📅 {item.time}</p>
                  <p>☀️ {item.weather}</p>
                  <p>📍 {item.location}</p>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col items-end gap-2">
            <span className="text-[10px] bg-black text-white px-2 py-1 rounded-full">
              {item.type}
            </span>

            <button className="bg-black text-white text-xs px-3 py-1 rounded-full hover:scale-105 transition">
              RESCHEDULE
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}