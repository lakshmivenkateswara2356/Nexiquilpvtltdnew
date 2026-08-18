import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Home,
  CalendarCheck,
} from "lucide-react";

const menus = [
  { name: "Home", icon: Home, path: "/" },
//   { name: "Food", icon: Utensils, path: "/foodpage" },
//   // { name: "Fashion", icon: Shirt, path: "/fashion" },
//   // { name: "Event", icon: Ticket, path: "/events" },
  { name: "Visit", icon: CalendarCheck, path: "/appointments" },
];

export default function BottomMenu() {
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[999] flex flex-col items-center max-w-[90vw]"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* Menu */}
      <div
        className={`bg-[#2A88BF]/40 backdrop-blur-xl w-full sm:w-[220px] px-6 sm:px-10 z-[100] py-3.5 sm:py-4 rounded-2xl flex justify-around items-center gap-6 sm:gap-10 text-white shadow-xl transition-all duration-500 mb-[-16px]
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
              onClick={(e) => {
                e.stopPropagation();
                setActive(menu.name);
                navigate(menu.path);
              }}
              className="flex flex-col items-center cursor-pointer group relative px-2 py-1"
            >
              {/* Icon */}
              <Icon
                size={22}
                strokeWidth={2}
                className={`transition-all duration-300 ${
                  active === menu.name
                    ? "text-white scale-110"
                    : "text-white/80 group-hover:text-white"
                }`}
              />

              {/* Label */}
              <span className="text-xs sm:text-sm mt-1 font-medium">{menu.name}</span>

              {/* Active / Hover underline */}
              <div
                className={`absolute -bottom-1 h-[3px] rounded-full bg-orange-400 transition-all duration-300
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
        className="flex items-center justify-center w-[160px] sm:w-[190px] h-7 rounded-xl bg-[#2A88BF]/60 backdrop-blur-xl border border-white/20 shadow-xl cursor-pointer hover:bg-white/30 active:scale-95 transition-all duration-300 mb-[-25px]"
      >
        <div className="w-[80px] sm:w-[100px] h-[5px] sm:h-[6px] mt-[-9px] bg-white/90 rounded-full"></div>
      </div>
    </div>
  );
}