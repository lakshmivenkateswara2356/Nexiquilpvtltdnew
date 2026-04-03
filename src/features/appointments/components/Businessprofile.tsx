"use client";

import { useState, useCallback, useMemo } from "react";
import { useLocation } from "react-router-dom";

import Header from "../components/Header";
import AboutSection from "../components/AboutSection";
import Calendar from "../components/Calendar";
import MeetingType from "../components/MeetingType";
import BookingPanel from "../components/bookingsuccess";
import RatingsSection from "./RatingsSection";
import YouMayAlsoLike from "./YouMayAlsoLike";
import BusinessProfileCard from "../components/BusinessProfileCard";
import Footer from "../../appointments/components/Footerapn";

type Profile = {
  id: string;
  businessName: string;
  ownerName: string;
  image: string;
  cover: string;
  rating: number;
  reviews: number;
  bookings: number;
  experience: string;
  response: string;
  active: boolean;
  services: {
    phone: boolean;
    virtual: boolean;
    inPerson: boolean;
  };
};

export default function BusinessProfilePage() {
  const location = useLocation();
  const cardData = location.state?.card;

  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [meetingType, setMeetingType] = useState("In-person");
  const [selectedService, setSelectedService] = useState<any>(null);

  const handleDateChange = useCallback((date: Date) => {
    setSelectedDate(date);
  }, []);

  const handleSlotChange = useCallback((slot: string) => {
    setSelectedSlot(slot);
  }, []);

  const handleMeetingChange = useCallback((type: string) => {
    setMeetingType(type);
  }, []);

  const handleServiceChange = useCallback((service: any) => {
    setSelectedService(service);
  }, []);

  if (!cardData) {
    return <div className="p-10 text-center">No Business Data Found</div>;
  }

  const profile: Profile = useMemo(
    () => ({
      id: cardData?.id || "default-id",
      businessName: cardData?.title || "Business Name",
      ownerName: cardData?.name || "Owner Name",
      image:
        cardData?.image ||
        "https://images.unsplash.com/photo-1580489944761-15a19d654956",
      cover:
        cardData?.image ||
        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",
      rating: cardData?.rating || 4.5,
      reviews: 120,
      bookings: 200,
      experience: "2Yrs",
      response: "Fast",
      active: true,
      services: {
        phone: true,
        virtual: true,
        inPerson: true,
      },
    }),
    [cardData]
  );

  return (
    <div className="bg-white min-h-screen">

      <Header cover={profile.cover} />

      {/* ✅ MAIN LAYOUT FIX */}
      <div className="
        w-[95%] mx-auto mt-5 md:mt-7
        flex flex-col lg:grid lg:grid-cols-12
        gap-5 md:gap-8
      ">

        {/* ================= MOBILE: PROFILE FIRST ================= */}
        <div className="lg:hidden">
          <BusinessProfileCard profile={profile} />
        </div>

        {/* ================= LEFT SECTION ================= */}
        <div
          className="
          w-full
          lg:col-span-8 flex flex-col gap-4

          /* DESKTOP SCROLL ONLY */
          lg:max-h-[770px]
          lg:overflow-y-auto

          will-change-transform
          transform-gpu
          contain-layout
        "
        >
          <AboutSection
            selectedService={selectedService}
            setSelectedService={handleServiceChange}
          />

          <Calendar
            selectedDate={selectedDate}
            setSelectedDate={handleDateChange}
          />

          <MeetingType
            meetingType={meetingType}
            setMeetingType={handleMeetingChange}
          />
        </div>

        {/* ================= RIGHT SECTION ================= */}
        <div className="
          w-full
          lg:col-span-4 flex flex-col gap-6
          lg:-mt-[140px]
         
        ">

          {/* DESKTOP ONLY */}
          <div className="hidden lg:block ">
            <BusinessProfileCard profile={profile} />
          </div>

          <BookingPanel
            selectedDate={selectedDate}
            selectedSlot={selectedSlot}
            setSelectedSlot={handleSlotChange}
            meetingType={meetingType}
            profile={profile}
            service={selectedService}
          />

        </div>

      </div>

      <RatingsSection />
      <YouMayAlsoLike />
      <Footer />

    </div>
  );
}