import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function Calendar({ selectedDate, setSelectedDate }: any) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [view, setView] = useState<"month" | "week">("month");

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const getDaysInMonth = (date: Date) =>
    new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();

  const getStartDay = (date: Date) =>
    new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const startOfWeek = (date: Date) => {
    const d = new Date(date);
    const day = d.getDay();
    d.setDate(d.getDate() - day);
    return d;
  };

  const changeMonth = (dir: "prev" | "next") => {
    if (view === "month") {
      setCurrentMonth(
        new Date(
          currentMonth.getFullYear(),
          currentMonth.getMonth() + (dir === "next" ? 1 : -1),
          1
        )
      );
    } else {
      setCurrentMonth(
        new Date(
          currentMonth.getFullYear(),
          currentMonth.getMonth(),
          currentMonth.getDate() + (dir === "next" ? 7 : -7)
        )
      );
    }
  };

  const dates: Date[] = [];

  if (view === "month") {
    const totalDays = getDaysInMonth(currentMonth);
    const startDay = getStartDay(currentMonth);

    for (let i = 0; i < startDay; i++) dates.push(null as any);

    for (let i = 1; i <= totalDays; i++) {
      dates.push(
        new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i)
      );
    }
  } else {
    const start = startOfWeek(currentMonth);
    for (let i = 0; i < 7; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      dates.push(d);
    }
  }

  return (
    <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-4 sm:p-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-3">

        <h2 className="
          text-[26px] sm:text-[32px] md:text-[42px] 
          font-semibold text-gray-800
        ">
          {currentMonth.toLocaleString("default", { month: "long" })}
          <span className="text-gray-400 ml-1">
            {currentMonth.getFullYear()}
          </span>
        </h2>

        <div className="flex flex-row sm:flex-col items-center gap-3 sm:gap-2">

          {/* Arrows */}
          <div className="flex items-center gap-3">
            <ChevronLeft
              onClick={() => changeMonth("prev")}
              className="cursor-pointer"
            />
            <ChevronRight
              onClick={() => changeMonth("next")}
              className="cursor-pointer"
            />
          </div>

          {/* Toggle */}
          <div className="
            bg-[#3F4850]/30 border 
            w-full sm:w-[150px] 
            flex rounded-[20px] p-[5px]
          ">
            <button
              onClick={() => setView("month")}
              className={`text-[10px] px-2 py-1 rounded w-full ${
                view === "month"
                  ? "bg-gray-100 border rounded-[20px] text-black font-bold"
                  : "text-white"
              }`}
            >
              Month
            </button>
            <button
              onClick={() => setView("week")}
              className={`text-[10px] px-2 py-1 rounded w-full ${
                view === "week"
                  ? "bg-gray-100 border rounded-[20px] text-black font-bold"
                  : "text-white"
              }`}
            >
              Week
            </button>
          </div>

        </div>
      </div>

      {/* Days */}
      <div className="grid grid-cols-7 text-[10px] sm:text-xs text-gray-400 mb-3">
        {days.map((d) => (
          <div key={d} className="text-center">
            {d}
          </div>
        ))}
      </div>

      {/* Dates */}
      <div className="grid grid-cols-7 gap-y-2">
        {dates.map((d, i) => {
          const isSelected =
            d &&
            selectedDate &&
            d.toDateString() === selectedDate.toDateString();

          const isPast = d && d < today;

          return (
            <div
              key={i}
              onClick={() => {
                if (d && !isPast) setSelectedDate(d);
              }}
              className={`
                h-8 w-8 sm:h-10 sm:w-10 
                flex items-center justify-center 
                rounded-lg sm:rounded-xl 
                mx-auto text-[12px] sm:text-sm
                
                ${
                  isSelected
                    ? "bg-[#2F7FB5] text-white shadow-md"
                    : isPast
                    ? "text-gray-300 cursor-not-allowed"
                    : "hover:bg-gray-100 cursor-pointer text-gray-700"
                }
              `}
            >
              {d ? d.getDate() : ""}
            </div>
          );
        })}
      </div>

      <button className="mt-4 sm:mt-6 bg-black text-white text-xs px-4 py-2 rounded-full">
        + Add a note...
      </button>
    </div>
  );
}