"use client";

import { useNavigate } from "react-router-dom";

import Encryptionmsg from "../../appointments/components/Encyptionmesg";

import Calander from "../../../Assets/Appointment/calandewr.png";
import Location from "../../../Assets/Appointment/loction.png";

export default function BookingPanel({
  selectedDate,
  selectedSlot,
  meetingType,
  service,
  profile,
  selectedPlan,
}: any) {

  const navigate = useNavigate();

  /* ================= MEETING DETAILS ================= */

  const meetingDetails: any = {
    "In-person": "Banjara Hills",
    "Virtual": "Secure Zoom",
    "Phone Call": "Direct Line",
  };

  /* ================= FORMAT DATE ================= */

  const formatDate = (date: Date | null) => {

    if (!date) return "--";

    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    });

  };

  /* ================= CONFIRM ================= */

  const handleConfirm = () => {

    if (
      !selectedDate ||
      !selectedSlot ||
      !service ||
      !selectedPlan
    ) {

      alert("Please complete all booking details");

      return;

    }

    const payload = {

      service,

      profile,

      booking: {

        date: selectedDate,

        slot: selectedSlot,

        meetingType,

        selectedPlan,

      },

    };

    console.log(
      "BOOKING PAYLOAD =>",
      payload
    );

    navigate("/Payment-details", {
      state: payload,
    });

  };

  /* ================= ENABLE BUTTON ================= */

  const isReady =
    selectedDate &&
    selectedSlot &&
    service &&
    selectedPlan;

  return (

   <div
  className="
    w-full
    sm:w-[440px]
    bg-white
    rounded-3xl
    p-5

    border
    border-gray-100

    shadow-[0_10px_40px_rgba(0,0,0,0.08)]

    backdrop-blur-sm

    transition-all
    duration-300
  "
>

      {/* ================= SUMMARY ================= */}

      <div className="p-2">

        <div className="text-[12px] py-2 font-semibold">
          SUMMARY
        </div>

        {/* ================= SERVICE ================= */}

        <p
          className="
            text-[12px]
            font-semibold
            text-gray-600
          "
        >
          SERVICE
        </p>

        <p className="font-semibold text-[15px]">
          {service?.title ||
            "Select a service"}
        </p>

        {/* ================= DATE ================= */}

        <div
          className="
            flex
            items-center
            gap-2
            mt-4
          "
        >

          <img
            src={Calander}
            className="w-4 h-4"
          />

          <p
            className="
              text-[12px]
              font-semibold
              text-gray-600
            "
          >
            DATE & TIME
          </p>

        </div>

        <p className="font-semibold text-[15px]">

          {formatDate(selectedDate)} •{" "}

          {selectedSlot || "--"}

        </p>

        {/* ================= MEETING ================= */}

        <div
          className="
            flex
            items-center
            gap-2
            mt-4
          "
        >

          <img
            src={Location}
            className="w-4 h-4"
          />

          <p
            className="
              text-[12px]
              font-semibold
              text-gray-600
            "
          >
            MEETING
          </p>

        </div>

        <p className="font-semibold text-[15px]">

          {meetingType || "--"}

          {meetingType && (

            <span className="ml-1">

              •{" "}

              {
                meetingDetails[
                  meetingType
                ]
              }

            </span>

          )}

        </p>

        {/* ================= PACKAGE ================= */}

        <div className="mt-5">

          <p
            className="
              text-[12px]
              font-semibold
              text-gray-600
            "
          >
            SELECTED PACKAGE
          </p>

          <p
            className="
              font-semibold
              text-[15px]
              mt-1
              text-[#2F7FB5]
            "
          >

            {selectedPlan
              ? selectedPlan
                  .charAt(0)
                  .toUpperCase() +
                selectedPlan.slice(1)
              : "--"}

          </p>

        </div>

        {/* ================= BUTTON ================= */}

        <button
          disabled={!isReady}
          onClick={handleConfirm}
          className={`
            w-full
            mt-6
            h-12
            rounded-xl
            font-semibold
            text-sm
            transition-all
            duration-300

            ${
              isReady
                ? "bg-[#2F7FB5] text-white hover:scale-[1.01] hover:shadow-lg"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }
          `}
        >

          Book Appointment

        </button>

      </div>

      {/* ================= ENCRYPTION MSG ================= */}

      <Encryptionmsg />

    </div>

  );
}