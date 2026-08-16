"use client";

import { useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Clock3,
  MonitorSmartphone,
} from "lucide-react";

import Encryptionmsg from "../../appointments/components/Encyptionmesg";

export default function BookingPanel({
  selectedDate,
  selectedSlot,
  meetingType,
  service,
  profile,
  selectedPlan,
  serviceId,       // real UUID from serviceDetails.serviceId
}: any) {
  const navigate = useNavigate();

  /* ================= PLAN PRICING ================= */

  const totalAmount = selectedPlan?.price || 0;

  /* ================= FORMAT DATE ================= */

  const formatDate = (date: Date | null) => {
    if (!date) return "Oct 12, 2023";

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (dateString: string) => {
  if (!dateString) return "";

  return new Date(dateString).toLocaleTimeString(
    "en-IN",
    {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }
  );
};

  /* ================= CONFIRM ================= */

  const handleConfirm = () => {
  if (
    !selectedDate ||
    !selectedSlot ||
    !selectedPlan
  ) {
    alert("Please complete all booking details");
    return;
  }

  const payload = {
    service,
    serviceId:
      serviceId ||
      service?.serviceId ||
      service?.id,

    profile,

    booking: {
      date: selectedDate,

      // Send the backend slot identifier explicitly
      slotIdentifier: selectedSlot.slotId,

      // Keep the complete slot if Payment-details needs it
      slot: selectedSlot,

      meetingType,
      selectedPlan,
    },
  };

  console.log("Checkout Payload =", payload);
  console.log(
    "Slot Identifier =",
    selectedSlot.slotId
  );

  navigate("/Payment-details", {
    state: payload,
  });
};

  /* ================= ENABLE BUTTON ================= */
  console.log("selectedDate =", selectedDate);
console.log("selectedSlot =", selectedSlot);
console.log("selectedPlan =", selectedPlan);

  const isReady =
    selectedDate &&
    selectedSlot &&
    selectedPlan; // ✅ FIX: service removed

    

  return (
    <div
      className="
        w-full
        sm:w-[430px]
        bg-[#F8F8F8]
        rounded-[20px]
        overflow-hidden
        border
        border-[#E5E7EB]
        shadow-[0_10px_40px_rgba(0,0,0,0.08)]
      "
    >
      {/* ================= HEADER ================= */}

      <div
        className="
          h-[70px]
          bg-[#2f7fb5]
          px-7
          flex
          items-center
        "
      >
        <h2
          className="
            text-white
            text-[16px]
            font-semibold
            tracking-[-0.3px]
          "
        >
          Booking Summary
        </h2>
      </div>

      {/* ================= CONTENT ================= */}

      <div className="px-7 py-3">

        {/* ================= PACKAGE ================= */}

        <div className="flex items-start justify-between">
          <div>
            <p className="
              text-[14px]
              uppercase
              tracking-[1px]
              text-[#707070]
              font-medium
            ">
              Package
            </p>

            <h3 className="
              text-[19px]
              leading-none
              font-bold
              text-[#111827]
            ">
              {selectedPlan?.displayName || "Select Plan"}
            </h3>
          </div>

          <div
            className="
              min-w-[72px]
              h-[30px]
              rounded-full
              bg-[#E7E8FF]
              flex
              items-center
              justify-center
              px-4
              text-[#2f7fb5]
              text-[15px]
              font-semibold
            "
          >
            ₹{totalAmount.toLocaleString()}
          </div>
        </div>

        {/* ================= DIVIDER ================= */}

        <div className="w-full h-[1px] bg-[#E3E3E3] my-5" />

        {/* ================= DATE ================= */}

        <div className="flex items-start gap-4 mb-4">
          <div className="w-[24px] h-[24px] flex items-center justify-center text-[#2f7fb5] mt-[2px]">
            <CalendarDays size={22} strokeWidth={2} />
          </div>

          <div>
            <p className="text-[12px] text-[#6B7280] font-medium leading-none">
              Date & Time
            </p>

            <p className="text-[15px] font-bold text-[#111827] mt-2 leading-none">
              {formatDate(selectedDate)}
            </p>
          </div>
        </div>

        {/* ================= TIME ================= */}

        <div className="flex items-start gap-4 mb-7">
          <div className="w-[24px] h-[24px] flex items-center justify-center text-[#2f7fb5] mt-[2px]">
            <Clock3 size={22} strokeWidth={2} />
          </div>

          <div>
            <p className="text-[12px] text-[#6B7280] font-medium leading-none">
              Initial Strategy Call
            </p>

           <p className="text-[15px] font-bold text-[#111827] mt-2">
  {selectedSlot?.startTime && selectedSlot?.endTime
    ? `${formatTime(
        selectedSlot.startTime
      )} - ${formatTime(
        selectedSlot.endTime
      )}`
    : "Select Time Slot"}

  {selectedPlan?.durationMinutes && (
    <span className="ml-2 text-gray-500">
      ({selectedPlan.durationMinutes} min)
    </span>
  )}
</p>
          </div>
        </div>

        {/* ================= FORMAT ================= */}

        <div className="flex items-start gap-4">
          <div className="w-[24px] h-[24px] flex items-center justify-center text-[#2f7fb5] mt-[2px]">
            <MonitorSmartphone size={22} strokeWidth={2} />
          </div>

          <div>
            <p className="text-[12px] text-[#6B7280] font-medium leading-none">
              Format
            </p>

            <p className="text-[15px] font-bold text-[#111827] mt-2 leading-none">
              {meetingType || " "}
            </p>
          </div>
        </div>

        {/* ================= DIVIDER ================= */}

        <div className="w-full h-[1px] bg-[#E3E3E3] my-3" />

        {/* ================= PRICE DETAILS ================= */}

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-[15px] text-[#4B5563] font-medium">
              Monthly Fee
            </p>

            <p className="text-[15px] font-bold text-[#111827]">
              ₹{totalAmount.toLocaleString()}.00
            </p>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-[15px] text-[#4B5563] font-medium">
              Onboarding Fee
            </p>

            <p className="text-[15px] font-bold text-[#2f7fb5]">
              Waived
            </p>
          </div>
        </div>

        {/* ================= TOTAL ================= */}

        <div className="flex items-end justify-between mt-4">
          <p className="text-[18px] font-semibold text-[#111827]">
            Total Due
          </p>

          <p className="text-[18px] font-bold text-[#2f7fb5]">
            ₹{totalAmount.toLocaleString()}.00
          </p>
        </div>

        {/* ================= BUTTON ================= */}

        <button
          disabled={!isReady}
          onClick={handleConfirm}
          className={`
            w-full
            h-[48px]
            rounded-[16px]
            mt-4
            text-[16px]
            font-medium
            transition-all
            duration-300

            ${
              isReady
                ? `
                  bg-[#2f7fb5]
                  text-white
                  hover:scale-[1.01]
                  hover:shadow-xl
                `
                : `
                  bg-gray-300
                  text-gray-500
                  cursor-not-allowed
                `
            }
          `}
        >
          Proceed to Checkout
        </button>

        {/* ================= ENCRYPTION ================= */}

        <div className="mt-4">
          <Encryptionmsg />
        </div>
      </div>
    </div>
  );
}