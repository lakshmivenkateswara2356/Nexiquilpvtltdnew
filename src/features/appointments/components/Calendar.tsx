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
  
} from "react";

/* ================= BACKEND DATA ================= */
import {
  getCalendarAvailability,
  getDayAvailability,
} from "../../../core/api/availabilityApi";


export default function Calendar({
  serviceId,
  pricingOptionId,
  selectedDate,
  setSelectedDate,
  selectedSlot,
  setSelectedSlot,
}: any) {

  useEffect(() => {
  console.log("SERVICE ID =", serviceId);
  console.log(
    "PRICING OPTION ID =",
    pricingOptionId
  );
}, [serviceId, pricingOptionId]);


useEffect(() => {
  if (!serviceId || !pricingOptionId) return;

  fetchTodaySlots();
}, [serviceId, pricingOptionId]);

  /* ================= DATE HELPERS ================= */

  const getLocalDate = (date: Date) =>
    new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    );

  const today =
    getLocalDate(new Date());


    const formatDateKey = (
  date: Date
) => {

  
  const yyyy =
    date.getFullYear();

  const mm = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const dd = String(
    date.getDate()
  ).padStart(2, "0");

  return `${yyyy}-${mm}-${dd}`;
};


const formatTime = (
  dateString: string
) => {
  return new Date(
    dateString
  ).toLocaleTimeString(
    "en-IN",
    {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }
  );
};
  /* ================= STATES ================= */


  const [calendarData, setCalendarData] = useState<any[]>([]);

const [dayAvailability, setDayAvailability] =
  useState<any>(null);

  

 
  

const [, setLoading] = useState(false);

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

  const [, setTodayAvailability] =
    useState<any>(null);

  const days = ["Su","Mo","Tu","We","Th","Fr","Sa"];

  /* ================= FORMAT DATE ================= */

  
  useEffect(() => {
    if (!serviceId || !pricingOptionId) return;
    fetchTodaySlots();
  }, [serviceId, pricingOptionId]);

  /* ================= FETCH CALENDAR ================= */

  const fetchCalendar = async () => {
  try {
    setLoading(true);

    const fromDate = formatDateKey(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth(),
        1
      )
    );


    const toDate = formatDateKey(
      new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth() + 1,
        0
      )
    );

    const response =
      await getCalendarAvailability(
        serviceId,
        pricingOptionId,
        fromDate,
        toDate
      );

      console.log(
  "CALENDAR RESPONSE =",
  response
);

    setCalendarData(
      response.dates || []
    );
  } catch (error) {
    console.error(
      "Calendar Error",
      error
    );
  } finally {
    setLoading(false);
  }
};

const fetchSlots = async (
  date: Date
) => {
  try {
    const response =
      await getDayAvailability(
        serviceId,
        pricingOptionId,
        formatDateKey(date)
      );

      console.log(
  "SLOTS RESPONSE =",
  response
);

    setDayAvailability(response);
  } catch (error) {
    console.error(
      "Slot Error",
      error
    );
  }
};


const fetchTodaySlots = async () => {
  try {
    const response =
      await getDayAvailability(
        serviceId,
        pricingOptionId,
        formatDateKey(today)
      );

    setTodayAvailability(response);
  } catch (error) {
    console.error(error);
  }
};

useEffect(() => {
  if (
    !serviceId ||
    !pricingOptionId
  )
    return;

  fetchCalendar();
}, [
  currentMonth,
  serviceId,
  pricingOptionId,
]);

  /* ================= FIND DATE DATA ================= */

 const getDateData = (
  date: Date
) => {
  const key =
    formatDateKey(date);

  return calendarData.find(
    (item: any) =>
      item.date === key
  );
};


useEffect(() => {
  if (
    !selectedDate ||
    !serviceId ||
    !pricingOptionId
  )
    return;

  fetchSlots(selectedDate);
}, [
  selectedDate,
  serviceId,
  pricingOptionId,
]);

  /* ================= TODAY DATA ================= */

  

  const todayAvailableSlots =
  dayAvailability?.slots?.filter(
    (slot: any) => !slot.isBooked
  ) || [];

  useEffect(() => {
  if (
    !serviceId ||
    !pricingOptionId
  )
    return;

  fetchSlots(today);
}, [
  serviceId,
  pricingOptionId
]);

  /* ================= MONTH HELPERS ================= */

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

  // const weekDates = useMemo(() => {

  //   const start =
  //     selectedDate || today;

  //   const first =
  //     new Date(start);

  //   first.setDate(
  //     start.getDate() -
  //       start.getDay()
  //   );

  //   return Array.from(
  //     { length: 7 },
  //     (_, i) => {

  //       const d = new Date(first);

  //       d.setDate(first.getDate() + i);

  //       return d;

  //     }
  //   );

  // }, [selectedDate]);

  /* ================= SELECTED DATE DATA ================= */

  // const selectedDateData =
  //   selectedDate
  //     ? getDateData(selectedDate)
  //     : null;

  const availableSlots =
  dayAvailability?.slots || [];

  /* ================= RESET SLOT ================= */

  useEffect(() => {

    setSelectedSlot(null);

  }, [selectedDate]);

  /* ================= DATE STATUS ================= */

  const getDateStatus = (
  date: Date
) => {

  const data =
    getDateData(date);

  if (!data) {
    return "available";
  }

  if (
    data.status ===
    "UNAVAILABLE"
  ) {
    return "unavailable";
  }

  if (
    data.status ===
    "FULLY_BOOKED"
  ) {
    return "fully-booked";
  }

  return "available";
};

  /* ================= DATE STYLES ================= */

  const getDateStyles = (
    status: string,
    isSelected: boolean,
    isPast: boolean
  ) => {

    if (isPast) {

      return `
        bg-[#FAFAFA]
        text-gray-300
        opacity-40
        cursor-not-allowed
      `;

    }

    if (isSelected) {

      return `
        bg-[#2f7fb5]
        text-white
        border-[#2f7fb5]
      `;

    }

    switch (status) {

      /* GREEN */

      case "available":

        return `
          bg-[#E8F5E9]
          border
          border-[#4CAF50]
          text-[#1B5E20]
          hover:scale-[1.03]
        `;

      /* RED */

      case "fully-booked":

        return `
          bg-[#FFEBEE]
          border
          border-[#F44336]
          text-[#B71C1C]
        `;

      /* GRAY */

      case "unavailable":

        return `
          bg-[#EEEEEE]
          border-2
          border-[#999999]
          text-[#666666]
          opacity-70
        `;

      default:

        return `
          bg-white
        `;

    }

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

        {/* BUTTON */}

        <button
          type="button"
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

      {/* ================= TODAY QUICK ACCESS ================= */}

      {/* ================= TODAY QUICK ACCESS ================= */}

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

    {/* TOP */}

    <div
      className="
        flex
        items-center
        justify-between
        flex-wrap
        gap-4
        mb-5
      "
    >

      <div>

        <p className="text-[11px] text-gray-500 font-semibold">
          TODAY DATE
        </p>

        <h3 className="text-[20px] font-bold text-[#1B2B4B] mt-1">

          {today.toLocaleDateString(
            "en-US",
            {
              weekday: "long",
              month: "short",
              day: "numeric",
            }
          )}

        </h3>

      </div>

      
    {/* AVAILABLE SLOT TITLE */}

    <div className="mb-3 ">

      <p
        className="
          text-[12px]
          font-bold
          text-gray-500
          uppercase
        "
      >

        .

      </p>

    </div>

    {/* SLOT BUTTONS */}

    {todayAvailableSlots.length === 0 ? (

      <div
        className="
          h-[60px]
          rounded-[14px]
          border
          border-dashed
          border-gray-300
          flex
          items-center
          justify-center
          text-[12px]
          text-gray-400
          bg-[#FAFAFA]
        "
      >

        No Slots Available Today

      </div>

    ) : (

      <div
        className="
          flex
          flex-wrap
          gap-3
        "
      >

        {todayAvailableSlots.map(
          (slot: any) => {

            const isSelected =
              selectedSlot?.slotId ===
              slot.slotIdentifier;

            return (

              <button
                type="button"
                key={slot.slotIdentifier}
                onClick={() => {

                  setSelectedDate(today);

                  const safeSlot = {
                    slotId: slot.slotIdentifier,
                    startTime: slot.startTime,
                    endTime: slot.endTime,
                    meetingType: slot.meetingType,
                    isBooked: slot.isBooked,
                  };

                  setSelectedSlot(safeSlot);

                }}
                className={`
                  min-w-[120px]
                  h-[62px]
                  px-4
                  rounded-[16px]
                  border
                  transition-all
                  flex
                  flex-col
                  justify-center
                  items-start
                  text-left

                  ${
                    isSelected
                      ? `
                        border-[#2648A1]
                        bg-[#EEF3FF]
                        shadow-sm
                      `
                      : `
                        border-gray-200
                        bg-white
                        hover:border-[#2648A1]
                        hover:shadow-sm
                      `
                  }
                `}
              >

                {/* TIME */}

                <span
                  className={`
                    text-[13px]
                    py-[2px]
                    font-bold

                    ${
                      isSelected
                        ? "text-[#2648A1]"
                        : "text-[#1B2B4B]"
                    }
                  `}
                >

                    {formatTime(slot.startTime)}
  {" - "}
  {formatTime(slot.endTime)}

                </span>

                {/* TYPE */}

                <span
                  className={`
                    text-[10px]
                    mt-1
                    font-semibold

                    ${
                      slot.meetingType ===
                      "VIRTUAL"
                        ? "text-green-600"
                        : slot.meetingType ===
                          "IN_PERSON"
                        ? "text-orange-600"
                        : "text-blue-600"
                    }
                  `}
                >


                </span>

              </button>

            );
          }
        )}

      </div>

    )}

    </div>


  </div>

)}

      {/* ================= FULL CALENDAR ================= */}

      {showCalendar && (

        <div className="mt-7">

          <div
            className="
              grid
              grid-cols-1
              lg:grid-cols-[1fr_280px]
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

                <div className="flex items-center gap-3">

                  {/* VIEW SWITCH */}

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
                      type="button"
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
                            ? "bg-black text-white shadow-sm"
                            : "text-gray-600 hover:bg-white"
                        }
                      `}
                    >

                      Month

                    </button>

                    <button
                      type="button"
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
                      type="button"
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
                      type="button"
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

                      const status =
                        getDateStatus(
                          localDate
                        );

                      return (

                        <button
                          type="button"
                          key={i}
                          disabled={isPast}
                          onClick={() =>
                            setSelectedDate(
                              localDate
                            )
                          }
                          className={`
                            relative
                            h-10
                            w-[60px]
                            mx-auto
                            rounded-[12px]
                            text-[12px]
                            font-semibold
                            transition-all
                            ${getDateStyles(
                              status,
                              isSelected,
                              isPast
                            )}
                          `}
                        >

                          {localDate.getDate()}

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
    h-[220px]
    overflow-y-auto
    pr-2
                "
              >

                {availableSlots.length === 0 && (

                  <div
                    className="
                      h-[60px]
                      rounded-[14px]
                      border
                      border-dashed
                      border-gray-300
                      flex
                      items-center
                      justify-center
                      text-sm
                      text-gray-400
                      bg-white
                    "
                  >

                    No Slots Available

                  </div>

                )}

                {availableSlots.map(
                  (slot: any) => {

                    const isSelected =
                      selectedSlot?.slotId ===
                      slot.slotIdentifier;

                    return (
                      
                      <button
                        type="button"
                        key={slot.slotIdentifier}
                        disabled={
                          slot.isBooked
                        }
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();

                          if (!slot || slot.isBooked) return;

                          console.log("SLOT =", slot);

                          const safeSlot = {
                            slotId: slot.slotIdentifier,
                            startTime: slot.startTime,
                            endTime: slot.endTime,
                            meetingType: slot.meetingType,
                            isBooked: slot.isBooked,
                          };

                          setSelectedSlot(safeSlot);
                        }}
                        className={`
                          h-[58px]
                          rounded-[14px]
                          border
                          px-4
                          flex
                          text-left
                          items-center
                          justify-between
                          font-semibold
                          text-[12px]
                          transition-all

                          ${
                            isSelected
                              ? "border-[#2648A1] bg-[#EEF3FF] text-[#2648A1]"
                              : slot.isBooked
                              ? "border-red-200 bg-red-50 text-red-400 cursor-not-allowed"
                              : "border-gray-200 bg-white hover:border-[#2648A1]"
                          }
                        `}
                      >

                        <div className="flex flex-col mt-4">

                          <span>

                            <span>
  {formatTime(slot.startTime)}
  {" - "}
  {formatTime(slot.endTime)}
</span>

                          </span>

                          <span
                            className={`
                              text-[10px]
                              mt-4
                              font-medium
                              ${
                                slot.meetingType ===
                                "VIRTUAL"
                                  ? "text-green-600"
                                  : slot.meetingType ===
                                    "IN_PERSON"
                                  ? "text-orange-600"
                                  : "text-blue-600"
                              }
                            `}
                          >

                      

                          </span>

                        </div>

                        {slot.isBooked ? (

                          <span className="text-[10px] font-bold">
                            BOOKED
                          </span>

                        ) : isSelected ? (

                          <CheckCircle2
                            size={18}
                          />

                        ) : null}

                      </button>

                    );
                  }
                )}

              </div>

              {/* ================= STATUS ================= */}

              <div
                className="
                  mt-6
                  flex
                  flex-col
                  gap-3
                  text-[13px]
                "
              >

                <div className="flex items-center gap-2">

                  <span
                    className="
                      w-4
                      h-4
                      rounded-md
                      bg-[#E8F5E9]
                      border
                      border-[#4CAF50]
                    "
                  />

                  <span>
                    Available Slots
                  </span>

                </div>

                <div className="flex items-center gap-2">

                  <span
                    className="
                      w-4
                      h-4
                      rounded-md
                      bg-[#FFEBEE]
                      border
                      border-[#F44336]
                    "
                  />

                  <span>
                    Fully Booked
                  </span>

                </div>

                <div className="flex items-center gap-2">

                  <span
                    className="
                      w-4
                      h-4
                      rounded-md
                      bg-[#EEEEEE]
                      border-2
                      border-[#999999]
                    "
                  />

                  <span>
                    Doctor Unavailable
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