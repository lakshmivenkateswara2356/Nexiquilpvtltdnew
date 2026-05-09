"use client";

import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  CalendarDays,
} from "lucide-react";

import {
  useState,
  useEffect,
  useMemo,
} from "react";

export default function Calendar({
  selectedDate,
  setSelectedDate,
  selectedSlot,
  setSelectedSlot,
  availability = {},
}: any) {

  /* ================= DATE HELPERS ================= */

  const getLocalDate = (date: Date) =>
    new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    );

  const today =
    getLocalDate(new Date());

  /* ================= STATES ================= */

  const [viewMode, setViewMode] =
    useState<"month" | "week">("month");

  const [showCalendar, setShowCalendar] =
    useState(false);

  const [currentMonth, setCurrentMonth] =
    useState(
      new Date(
        today.getFullYear(),
        today.getMonth(),
        1
      )
    );

  const days = [
    "S",
    "M",
    "T",
    "W",
    "T",
    "F",
    "S",
  ];

  /* ================= FORMAT DATE ================= */

  const formatDateKey = (date: Date) => {

    const d = getLocalDate(date);

    const yyyy = d.getFullYear();

    const mm = String(
      d.getMonth() + 1
    ).padStart(2, "0");

    const dd = String(
      d.getDate()
    ).padStart(2, "0");

    return `${yyyy}-${mm}-${dd}`;

  };

  const getDaysInMonth = (date: Date) =>
    new Date(
      date.getFullYear(),
      date.getMonth() + 1,
      0
    ).getDate();

  const getStartDay = (date: Date) =>
    new Date(
      date.getFullYear(),
      date.getMonth(),
      1
    ).getDay();

  /* ================= CHANGE MONTH ================= */

  const changeMonth = (
    dir: "prev" | "next"
  ) => {

    setCurrentMonth(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() +
          (dir === "next" ? 1 : -1),
        1
      )
    );

  };

  /* ================= MONTH DATES ================= */

  const monthDates: Date[] = [];

  const totalDays =
    getDaysInMonth(currentMonth);

  const startDay =
    getStartDay(currentMonth);

  for (let i = 0; i < startDay; i++) {

    monthDates.push(null as any);

  }

  for (let i = 1; i <= totalDays; i++) {

    monthDates.push(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth(),
        i
      )
    );

  }

  /* ================= WEEK DATES ================= */

  const weekDates = useMemo(() => {

    const start =
      selectedDate || today;

    const first =
      new Date(start);

    first.setDate(
      start.getDate() -
        start.getDay()
    );

    return Array.from(
      { length: 7 },
      (_, i) => {

        const d = new Date(first);

        d.setDate(first.getDate() + i);

        return d;

      }
    );

  }, [selectedDate]);

  /* ================= SLOTS ================= */

  const allSlots = [
    "09:00 AM",
    "11:30 AM",
    "02:00 PM",
    "04:45 PM",
  ];

  const availableSlots =
    selectedDate &&
    formatDateKey(selectedDate)
      in availability
      ? availability[
          formatDateKey(selectedDate)
        ]
      : allSlots;

  /* ================= RESET SLOT ================= */

  useEffect(() => {

    setSelectedSlot(null);

  }, [selectedDate]);

  /* ================= STATUS COLORS ================= */

  const getStatusColor = (
    date: Date
  ) => {

    const key =
      formatDateKey(date);

    const slots =
      availability[key] ||
      allSlots;

    if (slots.length === 0) {

      return "bg-red-500";

    }

    return "bg-green-500";

  };

  return (

    <div
      className="
        bg-[#F7F7FA]
        border
        border-gray-200
        rounded-[28px]
        p-5
        md:p-7

        border
    border-white/60

    shadow-[0_20px_60px_rgba(15,23,42,0.12)]

    hover:shadow-[0_25px_70px_rgba(15,23,42,0.16)]

    transition-all
      "
    >

      {/* ================= TOP HEADER ================= */}

      <div
        className="
          flex
          flex-col
          md:flex-row
          md:items-center
          md:justify-between
          gap-4
        "
      >

        <div>

          <h2
            className="
              text-[20px]
              md:text-[20px]
              font-bold
              text-[#1B2B4B]
            "
          >

            Select Preferred Start Date

          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Choose your preferred date and time slot
          </p>

        </div>

        {/* SHOW / HIDE BUTTON */}

        <button
          onClick={() =>
            setShowCalendar(
              !showCalendar
            )
          }
          className="
            h-11
            px-5
            rounded-[14px]
            bg-black
            text-white
            text-[12px]
            font-semibold
            flex
            items-center
            gap-2
            transition-all
            hover:scale-[1.02]
          "
        >

          <CalendarDays size={14} />

          {showCalendar
            ? "Hide Calendar"
            : "Show Calendar"}

        </button>

      </div>

      {/* ================= COLLAPSED VIEW ================= */}

      {!showCalendar && (

        <div
          className="
            mt-6
            bg-white
            rounded-2xl
            border
            border-gray-200
            p-5
          "
        >

          <div
            className="
              flex
              items-center
              justify-between
              flex-wrap
              gap-3
            "
          >

            <div>

              <p className="text-[11px] text-gray-500 font-semibold">
                SELECTED DATE
              </p>

              <h3 className="text-[18px] font-bold text-[#1B2B4B] mt-1">

                {selectedDate
                  ? selectedDate.toLocaleDateString(
                      "en-US",
                      {
                        weekday: "long",
                        month: "short",
                        day: "numeric",
                      }
                    )
                  : "No Date Selected"}

              </h3>

            </div>

            <div>

              <p className="text-[12px] text-gray-500 font-semibold">
                SELECTED SLOT
              </p>

              <h3 className="text-[18px] font-bold text-[#2648A1] mt-1">

                {selectedSlot || "--"}

              </h3>

            </div>

          </div>

        </div>

      )}

      {/* ================= FULL CALENDAR ================= */}

      {showCalendar && (

        <div className="mt-7">

          {/* MAIN GRID */}

          <div
            className="
              grid
              grid-cols-1
              lg:grid-cols-[1fr_220px]
              gap-6
            "
          >

            {/* ================= CALENDAR ================= */}

            <div
              className="
                bg-white
                border
                border-gray-200
                rounded-[22px]
                p-5
              "
            >

              {/* HEADER */}

              <div
                className="
                  flex
                  flex-col
                  md:flex-row
                  md:items-center
                  md:justify-between
                  gap-4
                  mb-6
                "
              >

                {/* MONTH */}

                <h3
                  className="
                    text-[24px]
                    font-bold
                    text-[#2648A1]
                  "
                >

                  {currentMonth.toLocaleString(
                    "default",
                    {
                      month: "long",
                    }
                  )}{" "}
                  {currentMonth.getFullYear()}

                </h3>

                {/* RIGHT CONTROLS */}

                <div className="flex items-center gap-3">

                  {/* WEEK / MONTH SWITCH */}

                  <div
                    className="
                      flex
                      items-center
                      bg-[#F5F7FC]
                      rounded-[20px]
                      p-1
                      border
                      border-gray-200
                    "
                  >

                    <button
                      onClick={() =>
                        setViewMode("month")
                      }
                      className={`
                        px-4
                        py-2
                        rounded-[20px]
                        text-[12px]
                        font-semibold
                        transition-all

                        ${
                          viewMode === "month"
                            ? "bg-[black] text-white shadow-sm"
                            : "text-gray-600 hover:bg-white"
                        }
                      `}
                    >

                      Month

                    </button>

                    <button
                      onClick={() =>
                        setViewMode("week")
                      }
                      className={`
                        px-4
                        py-2
                        rounded-[20px]
                        text-[12px]
                        font-semibold
                        transition-all

                        ${
                          viewMode === "week"
                            ? "bg-black text-white shadow-sm"
                            : "text-gray-600 hover:bg-white"
                        }
                      `}
                    >

                      Week

                    </button>

                  </div>

                  {/* CHEVRONS */}

                  <div
                    className="
                      flex
                      items-center
                      gap-2
                    "
                  >

                    <button
                      onClick={() =>
                        changeMonth("prev")
                      }
                      className="
                        h-10
                        w-10
                        rounded-xl
                        border
                        border-gray-200
                        flex
                        items-center
                        justify-center
                        hover:bg-[#EEF3FF]
                        transition-all
                      "
                    >

                      <ChevronLeft size={20} />

                    </button>

                    <button
                      onClick={() =>
                        changeMonth("next")
                      }
                      className="
                        h-10
                        w-10
                        rounded-xl
                        border
                        border-gray-200
                        flex
                        items-center
                        justify-center
                        hover:bg-[#EEF3FF]
                        transition-all
                      "
                    >

                      <ChevronRight size={20} />

                    </button>

                  </div>

                </div>

              </div>

              {/* DAYS */}

              <div
                className="
                  grid
                  grid-cols-7
                  mb-4
                "
              >

                {days.map((d) => (

                  <div
                    key={d}
                    className="
                      text-center
                      text-gray-400
                      font-semibold
                    "
                  >

                    {d}

                  </div>

                ))}

              </div>

              {/* ================= MONTH VIEW ================= */}

              {viewMode === "month" && (

                <div
                  className="
                    grid
                    grid-cols-7
                    gap-y-4
                  "
                >

                  {monthDates.map(
                    (d, i) => {

                      if (!d) {

                        return (
                          <div
                            key={i}
                          ></div>
                        );

                      }

                      const localDate =
                        getLocalDate(d);

                      const dateKey =
                        formatDateKey(
                          localDate
                        );

                      const isSelected =
                        selectedDate &&
                        formatDateKey(
                          selectedDate
                        ) === dateKey;

                      const isPast =
                        localDate < today;

                      return (

                        <button
                          key={i}
                          disabled={isPast}
                          onClick={() =>
                            setSelectedDate(
                              localDate
                            )
                          }
                          className={`
                            relative
                            h-8
                            w-[60px]
                            mx-auto
                            rounded-[10px]
                            text-[12px]
                            font-semibold
                            transition-all

                            ${
                              isSelected
                                ? "bg-[#2f7fb5] text-white"
                                : isPast
                                ? "text-gray-300"
                                : "hover:bg-[#EEF3FF]"
                            }
                          `}
                        >

                          {localDate.getDate()}

                          {!isPast && (

                            <span
                              className={`
                                absolute
                                bottom-[3px]
                                left-1/2
                                -translate-x-1/2
                                w-2
                                h-2
                                rounded-full
                                ${getStatusColor(
                                  localDate
                                )}
                              `}
                            />

                          )}

                        </button>

                      );
                    }
                  )}

                </div>

              )}

              {/* ================= WEEK VIEW ================= */}

              {viewMode === "week" && (

                <div
                  className="
                    grid
                    grid-cols-7
                    gap-3
                    
                  "
                >

                  {weekDates.map(
                    (
                      localDate,
                      i
                    ) => {

                      const isSelected =
                        selectedDate &&
                        formatDateKey(
                          selectedDate
                        ) ===
                          formatDateKey(
                            localDate
                          );

                      const isPast =
                        localDate < today;

                      return (

                        <button
                          key={i}
                          disabled={isPast}
                          onClick={() =>
                            setSelectedDate(
                              localDate
                            )
                          }
                          className={`
                            relative
                            h-[30px]
                            rounded-[10px]
                            border
                            flex
                            text-[10px]
                           
                            flex-col
                            items-center
                            justify-center
                            transition-all

                            ${
                              isSelected
                                ? "bg-[#2f7fb5]  text-white border-[#163E96]"
                                : "bg-white hover:bg-[#EEF3FF]"
                            }
                          `}
                        >

                          <span className="text-[1px]">

                            {
                              days[
                                localDate.getDay()
                              ]
                            }

                          </span>

                          <span
                            className="
                              font-bold
                              text-[12px]
                            "
                          >

                            {localDate.getDate()}

                          </span>

                          <span
                            className={`
                              absolute
                              bottom-2
                              w-2
                              h-2
                              rounded-full
                              ${getStatusColor(
                                localDate
                              )}
                            `}
                          />

                        </button>

                      );
                    }
                  )}

                </div>

              )}

            </div>

            {/* ================= SLOTS ================= */}

            <div>

              <p
                className="
                  text-[13px]
                  font-bold
                  text-gray-500
                  mb-4
                  uppercase
                "
              >

                Available Slots

              </p>

              <div
                className="
                  flex
                  flex-col
                  gap-3
                "
              >

                {allSlots.map(
                  (slot) => {

                    const isAvailable =
                      availableSlots.includes(
                        slot
                      );

                    return (

                      <button
                        key={slot}
                        disabled={
                          !isAvailable
                        }
                        onClick={() => {

                          if (
                            isAvailable
                          ) {

                            setSelectedSlot(
                              slot
                            );

                          }

                        }}
                        className={`
                          h-[48px]
                          rounded-[14px]
                          border
                          px-4
                          flex
                          text-center
                          items-center
                          justify-between
                          font-semibold
                          text-[12px]
                          transition-all

                          ${
                            selectedSlot ===
                            slot
                              ? "border-[#2648A1] bg-[#EEF3FF] text-[#2648A1]"
                              : isAvailable
                              ? "border-gray-200 bg-white"
                              : "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed"
                          }
                        `}
                      >

                        {slot}

                        {selectedSlot ===
                          slot && (

                          <CheckCircle2
                            size={15}
                          />

                        )}

                      </button>

                    );
                  }
                )}

              </div>

              {/* STATUS */}

              <div
                className="
                  mt-6
                  flex
                  flex-col
                  gap-2
                  text-[13px]
                "
              >

                <div className="flex items-center gap-2">

                  <span
                    className="
                      w-3
                      h-3
                      rounded-full
                      bg-green-500
                    "
                  />

                  <span>
                    Slots Available
                  </span>

                </div>

                <div className="flex items-center gap-2">

                  <span
                    className="
                      w-3
                      h-3
                      rounded-full
                      bg-red-500
                    "
                  />

                  <span>
                    Fully Booked
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}