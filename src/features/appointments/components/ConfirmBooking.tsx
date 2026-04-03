"use client";

import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Calendar, MapPin, FileText } from "lucide-react";
import ChatSupport from "../components/ChatSupport";

export default function ConfirmationPage() {
  const location = useLocation();
  const state = location.state;

  if (!state || !state.booking || !state.profile || !state.service) {
    return (
      <div className="flex justify-center items-center py-32 text-center">
        Booking information not found. Please go back and confirm your appointment.
      </div>
    );
  }

  const { profile, service, booking } = state;

  const [referenceId] = useState<string>(
    booking.referenceId || `BK-${Date.now()}-${Math.floor(Math.random() * 1000)}`
  );

  const formatDate = (date: Date) =>
    new Date(date).toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    });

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
        Your consultation has been successfully scheduled with {profile.ownerName} ({profile.businessName})
      </p>

      {/* 🔥 Glass Card */}
      <div className="mt-8 sm:mt-12 w-full sm:w-[720px] rounded-2xl sm:rounded-[28px] backdrop-blur-xl bg-white/70 border border-white/40 shadow-lg sm:shadow-[0_20px_60px_rgba(0,0,0,0.12)] overflow-hidden">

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

            <p className="relative text-[10px] sm:text-xs tracking-wider opacity-70 text-center">
              {profile.businessName}
            </p>

            <div className="relative mt-4 sm:mt-6 text-center text-[10px] sm:text-xs opacity-90">
              ⚖
              <p className="mt-1">{service?.title}</p>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="w-full sm:w-[62%] p-5 sm:p-8 space-y-5 sm:space-y-7 bg-white/60 backdrop-blur-md">

            {/* DATE */}
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Calendar className="text-[#2F7FB5] w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <p className="text-[10px] sm:text-xs text-gray-600">Date & Time</p>
                <p className="font-semibold text-sm sm:text-base text-gray-800">
                  {formatDate(booking.date)}
                </p>
                <p className="text-xs sm:text-sm text-black">
                  at {booking.slot}
                </p>
              </div>
            </div>

            {/* LOCATION */}
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="bg-blue-100 p-2 rounded-lg">
                <MapPin className="text-[#2F7FB5] w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <p className="text-[10px] sm:text-xs text-gray-600">Meeting Location</p>
                <p className="font-semibold text-sm sm:text-base text-black">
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
                <FileText className="text-[#2F7FB5] w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <p className="text-[10px] sm:text-xs text-gray-600">Reference ID</p>
                <p className="font-semibold text-sm sm:text-base text-black">
                  {referenceId}
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-8 sm:mt-10 w-full sm:w-auto">

        <button className="w-full sm:w-auto bg-black text-white px-6 py-3 rounded-xl flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition">
          📅 Add to Calendar
        </button>

        <button className="w-full sm:w-auto bg-gray-200 text-gray-700 px-6 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-300 transition">
          ⬛ Return to Dashboard
        </button>

      </div>

      <ChatSupport />

      <p className="text-[10px] sm:text-xs text-gray-400 mt-6 text-center px-4">
        A confirmation email has been sent to your registered address.
        <br />
        Please arrive 10 minutes prior to your scheduled time.
      </p>
    </div>
  );
}