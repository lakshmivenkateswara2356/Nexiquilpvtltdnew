"use client";

import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Calendar, MapPin, FileText } from "lucide-react";
import ChatSupport from "../components/ChatSupport";

export default function ConfirmationPage() {
  const location = useLocation();
  const state = location.state;

  // ✅ SAFE GUARD (prevents crash)
  if (!state || !state.booking || !state.profile || !state.service) {
    return (
      <div className="flex justify-center items-center py-32 text-center">
        Booking information not found. Please go back and confirm your appointment.
      </div>
    );
  }

  const { profile, service, booking } = state;

  const [referenceId] = useState(
    booking.referenceId ||
      `BK-${Date.now()}-${Math.floor(Math.random() * 1000)}`
  );

  // ✅ SAFE DATE HANDLING
  const safeDate = booking?.date ? new Date(booking.date) : null;

  const formatDate = (date: Date | string | null) =>
    date
      ? new Date(date).toLocaleDateString("en-US", {
          weekday: "long",
          month: "short",
          day: "numeric",
        })
      : "--";

  // ✅ SAFE SLOT HANDLING
  const renderSlot = () => {
    if (!booking?.slot) return "--";

    if (typeof booking.slot === "object") {
      return `${booking.slot.startTime} - ${booking.slot.endTime}`;
    }

    return booking.slot;
  };

  return (
    <div className="flex flex-col items-center justify-center py-16 sm:py-21 px-4 bg-[#f6f8fb]">

      {/* Success Icon */}
      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#2F7FB5] flex items-center justify-center text-white text-xl sm:text-2xl shadow-lg shadow-blue-200">
        ✓
      </div>

      <p className="mt-4 sm:mt-6 text-gray-500 font-medium text-sm sm:text-base">
        Congratulations!
      </p>

      <h1 className="text-2xl sm:text-4xl font-bold mt-2 text-gray-900 text-center">
        Appointment Confirmed!
      </h1>

      <p className="text-gray-500 mt-2 text-xs sm:text-sm text-center max-w-md">
        Your consultation has been successfully scheduled with {profile.ownerName} (
        {profile.businessName})
      </p>

      {/* GLASS CARD */}
      <div className="mt-8 sm:mt-12 w-full sm:w-[720px] rounded-2xl sm:rounded-[28px] backdrop-blur-xl bg-white/70 border border-white/40 shadow-lg overflow-hidden">

        <div className="flex flex-col sm:flex-row">

          {/* LEFT PANEL */}
          <div className="w-full sm:w-[38%] relative bg-gradient-to-br from-[#2F7FB5] via-[#3B93C7] to-[#4fa3d1] text-white flex flex-col items-center justify-center px-4 sm:px-6 py-6 sm:py-10">

            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>

            <img
              src={profile.image}
              className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-white shadow-md object-cover"
            />

            <h3 className="relative mt-3 sm:mt-4 text-sm sm:text-lg font-semibold text-center">
              {profile.ownerName}
            </h3>

            <p className="relative text-[10px] sm:text-xs opacity-70 text-center">
              {profile.businessName}
            </p>

            <div className="relative mt-4 sm:mt-6 text-center text-[10px] sm:text-xs opacity-90">
              ⚖
              <p className="mt-1">{service?.title}</p>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="w-full sm:w-[62%] p-5 sm:p-8 space-y-6 bg-white/60 backdrop-blur-md">

            {/* DATE */}
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Calendar className="text-[#2F7FB5] w-5 h-5" />
              </div>

              <div>
                <p className="text-xs text-gray-600">Date & Time</p>
                <p className="font-semibold text-sm sm:text-base text-gray-800">
                  {safeDate ? formatDate(safeDate) : "--"}
                </p>

                <p className="text-xs sm:text-sm text-black">
                  at {renderSlot()}
                </p>
              </div>
            </div>

            {/* LOCATION */}
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="bg-blue-100 p-2 rounded-lg">
                <MapPin className="text-[#2F7FB5] w-5 h-5" />
              </div>

              <div>
                <p className="text-xs text-gray-600">Meeting Location</p>
                <p className="font-semibold text-sm text-black">
                  {booking.meetingType}
                </p>
                <p className="text-xs sm:text-sm text-black">
                  {booking.location || "N/A"}
                </p>
              </div>
            </div>

            {/* REF ID */}
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="bg-blue-100 p-2 rounded-lg">
                <FileText className="text-[#2F7FB5] w-5 h-5" />
              </div>

              <div>
                <p className="text-xs text-gray-600">Reference ID</p>
                <p className="font-semibold text-sm text-black">
                  {referenceId}
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* BUTTONS */}
      <div className="flex flex-col sm:flex-row gap-3 mt-8">

        <button className="bg-black text-white px-6 py-3 rounded-xl">
          📅 Add to Calendar
        </button>

        <button className="bg-gray-200 text-gray-700 px-6 py-3 rounded-xl">
          ⬛ Return to Dashboard
        </button>

      </div>

      <ChatSupport />

      <p className="text-xs text-gray-400 mt-6 text-center px-4">
        A confirmation email has been sent to your registered address.
        <br />
        Please arrive 10 minutes prior to your scheduled time.
      </p>
    </div>
  );
}