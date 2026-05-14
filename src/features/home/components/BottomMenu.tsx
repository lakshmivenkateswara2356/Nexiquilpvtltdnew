import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Home,
  Utensils,
  Shirt,
  Ticket,
  CalendarCheck,
} from "lucide-react";

const menus = [
  { name: "Home", icon: Home, path: "/" },
  // { name: "Food", icon: Utensils, path: "/foodpage" },
  // { name: "Fashion", icon: Shirt, path: "/fashion" },
  // { name: "Event", icon: Ticket, path: "/events" },
  { name: "Visit", icon: CalendarCheck, path: "/appointments" },
];

export default function BottomMenu() {
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[999] flex flex-col items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* Menu */}
      <div
        className={`bg-[#2A88BF]/30 backdrop-blur-xl w-[190px] px-10 z-[100] py-4 rounded-2xl flex gap-10 text-white shadow-xl transition-all duration-500 mb-[-16px]
        ${
          open
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-6 pointer-events-none"
        }`}
      >
        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <div
              key={menu.name}
              onClick={() => {
                setActive(menu.name);
                navigate(menu.path);
              }}
              className="flex flex-col items-center cursor-pointer group relative"
            >
              {/* Icon */}
              <Icon
                size={24}
                strokeWidth={2}
                className={`transition-all duration-300 ${
                  active === menu.name
                    ? "text-white scale-110"
                    : "text-white/80 group-hover:text-white"
                }`}
              />

              {/* Label */}
              <span className="text-sm mt-1">{menu.name}</span>

              {/* Active / Hover underline */}
              <div
                className={`absolute -bottom-2 h-[3px] rounded-full bg-orange-400 transition-all duration-300
                ${
                  active === menu.name
                    ? "w-full opacity-100"
                    : "w-0 group-hover:w-full opacity-100"
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Trigger Line */}
      <div
        onClick={() => setOpen(!open)}
        className="flex items-center justify-center w-[190px] h-7 rounded-xl bg-[#2A88BF]/50 backdrop-blur-xl border border-white/20 shadow-xl cursor-pointer hover:bg-white/20 transition-all duration-300 mb-[-25px]"
      >
        <div className="w-[100px] h-[6px] mt-[-9px] bg-white/90 rounded-full"></div>
      </div>
    </div>
  );
}