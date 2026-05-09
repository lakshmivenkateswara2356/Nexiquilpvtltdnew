"use client";

import { useState, useCallback, useMemo, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  Bell,
  Heart,
  User,
  Info,
  Share2,
  ArrowLeft,
  X,
} from "lucide-react";

import Header from "../components/Header";
import AboutSection from "../components/AboutSection";
import Calendar from "../components/Calendar";
import MeetingType from "../components/MeetingType";
import BookingPanel from "../components/bookingsuccess";
import RatingsSection from "./RatingsSection";
import YouMayAlsoLike from "./YouMayAlsoLike";
import BusinessProfileCard from "../components/BusinessProfileCard";
import Footer from "../../appointments/components/Footerapn";
import PricingPlans from "./PricingPlans";

import QRCode from "react-qr-code";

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

  const navigate = useNavigate();

  const cardData = location.state?.card;

  /* ================= STATES ================= */

  const [selectedDate, setSelectedDate] =
    useState<Date | null>(null);

  const [selectedSlot, setSelectedSlot] =
    useState<string | null>(null);

  const [meetingType, setMeetingType] =
    useState("In-person");

  const [selectedService, setSelectedService] =
    useState<any>(null);

  /* ================= PRICING ================= */

  const [selectedPlan, setSelectedPlan] =
    useState("gold");

  /* ================= SHARE MODAL ================= */

  const [showShare, setShowShare] =
    useState(false);

  /* ================= ICON STATES ================= */

  const [isFavorite, setIsFavorite] =
    useState(false);

  const [notificationsOn, setNotificationsOn] =
    useState(false);

  useEffect(() => {

    const mockApi = async () => {

      await new Promise((res) =>
        setTimeout(res, 300)
      );

      setIsFavorite(true);

      setNotificationsOn(false);

    };

    mockApi();

  }, []);

  const toggleFavorite = () =>
    setIsFavorite((prev) => !prev);

  const toggleNotifications = () =>
    setNotificationsOn((prev) => !prev);

  const handleAccount = () =>
    alert("Account (dummy)");

  const handleInfo = () =>
    alert("Info (dummy)");

  const handleShare = () =>
    setShowShare(true);

  const handleDateChange = useCallback(
    (date: Date) => {
      setSelectedDate(date);
    },
    []
  );

  const handleSlotChange = useCallback(
    (slot: string) => {
      setSelectedSlot(slot);
    },
    []
  );

  const handleMeetingChange = useCallback(
    (type: string) => {
      setMeetingType(type);
    },
    []
  );

  const handleServiceChange = useCallback(
    (service: any) => {
      setSelectedService(service);
    },
    []
  );

  if (!cardData) {

    return (
      <div className="p-10 text-center">
        No Business Data Found
      </div>
    );

  }

  const profile: Profile = useMemo(
    () => ({
      id: cardData?.id || "default-id",

      businessName:
        cardData?.title || "Business Name",

      ownerName:
        cardData?.name || "Owner Name",

      image: cardData?.image,

      cover: cardData?.image,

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

  const shareLink =
    `${window.location.origin}/business/${profile.id}`;

  const handleCopy = () => {

    navigator.clipboard.writeText(shareLink);

    alert("Link copied!");

  };

  return (

    <div className="bg-white min-h-screen">

      {/* ================= HEADER ================= */}

      <div className="relative">

        <Header cover={profile.cover} />

        {/* BACK BUTTON */}

        <div className="absolute top-4 left-4 flex items-center gap-2 text-white z-50">

          <button
            onClick={() => navigate(-1)}
            className="bg-black/40 p-2 rounded-full"
          >

            <ArrowLeft size={18} />

          </button>

        </div>

        {/* RIGHT ICONS */}

        <div className="absolute top-4 right-4 flex gap-3 z-50">

          <button
            onClick={toggleNotifications}
            className="bg-white/90 p-2 rounded-full shadow"
          >

            <Bell
              size={18}
              className={
                notificationsOn
                  ? "text-green-500"
                  : ""
              }
            />

          </button>

          <button
            onClick={toggleFavorite}
            className="bg-white/90 p-2 rounded-full shadow"
          >

            <Heart
              size={18}
              className={
                isFavorite
                  ? "text-red-500 fill-red-500"
                  : ""
              }
            />

          </button>

          <button
            onClick={handleAccount}
            className="bg-white/90 p-2 rounded-full shadow"
          >

            <User size={18} />

          </button>

          <button
            onClick={handleInfo}
            className="bg-white/90 p-2 rounded-full shadow"
          >

            <Info size={18} />

          </button>

          <button
            onClick={handleShare}
            className="bg-white/90 p-2 rounded-full shadow"
          >

            <Share2 size={18} />

          </button>

        </div>

      </div>

      {/* ================= MAIN ================= */}

      <div
        className="
          w-[95%]
          mx-auto
          mt-5
          md:mt-7
          flex
          flex-col
          lg:grid
          lg:grid-cols-12
          gap-5
          md:gap-8
        "
      >

        {/* MOBILE PROFILE CARD */}

        <div className="lg:hidden">

          <BusinessProfileCard
            profile={profile}
          />

        </div>

        {/* LEFT CONTENT */}

        <div
          className="
            w-full
            lg:col-span-8
            flex
            flex-col
            gap-4
            lg:max-h-[770px]
            lg:overflow-y-auto
          "
        >

          <AboutSection
            selectedService={selectedService}
            setSelectedService={
              handleServiceChange
            }
          />

          <Calendar
            selectedDate={selectedDate}
            setSelectedDate={
              handleDateChange
            }
            selectedSlot={selectedSlot}
            setSelectedSlot={
              handleSlotChange
            }
            availability={{}}
          />

          {/* ================= PRICING ================= */}

          <PricingPlans
            selected={selectedPlan}
            setSelected={setSelectedPlan}
          />

          {/* ================= MEETING TYPE ================= */}

          <MeetingType
            meetingType={meetingType}
            setMeetingType={
              handleMeetingChange
            }
          />

        </div>

        {/* RIGHT PANEL */}

        <div
          className="
            w-full
            lg:col-span-4
            flex
            flex-col
            gap-6
            lg:-mt-[140px]
          "
        >

          {/* DESKTOP PROFILE */}

          <div className="hidden lg:block">

            <BusinessProfileCard
              profile={profile}
            />

          </div>

          {/* ================= BOOKING PANEL ================= */}

          <BookingPanel
            selectedDate={selectedDate}
            selectedSlot={selectedSlot}
            setSelectedSlot={
              handleSlotChange
            }
            meetingType={meetingType}
            profile={profile}
            service={selectedService}
            availability={{}}
            selectedPlan={selectedPlan}
          />

        </div>

      </div>

      {/* ================= EXTRA SECTIONS ================= */}

      <RatingsSection />

      <YouMayAlsoLike />

      <Footer />

      {/* ================= SHARE MODAL ================= */}

      {showShare && (

        <div
          className="
            fixed
            inset-0
            bg-black/50
            flex
            items-center
            justify-center
            z-[999]
          "
        >

          <div
            className="
              bg-white
              p-6
              rounded-2xl
              w-[320px]
              text-center
              relative
            "
          >

            <button
              onClick={() =>
                setShowShare(false)
              }
              className="absolute top-2 right-2"
            >

              <X size={18} />

            </button>

            <h2 className="font-bold mb-3">
              Share Business
            </h2>

            <QRCode
              value={shareLink}
              size={160}
            />

            <p className="text-xs mt-3 break-all">
              {shareLink}
            </p>

            <button
              onClick={handleCopy}
              className="
                mt-3
                bg-black
                text-white
                px-4
                py-2
                rounded-lg
                w-full
              "
            >

              Copy Link

            </button>

          </div>

        </div>

      )}

    </div>
  );
}