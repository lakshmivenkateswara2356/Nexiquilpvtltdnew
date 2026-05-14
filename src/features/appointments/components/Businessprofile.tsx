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
  Instagram,
  MessageCircle,
  Copy,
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

  /* ================= COPY LINK ================= */

  const handleCopy = () => {
    navigator.clipboard.writeText(shareLink);

    alert("Link copied!");
  };

  /* ================= WHATSAPP SHARE ================= */

  const handleWhatsappShare = () => {
    const text = `Check out ${profile.businessName} on our platform 👇\n${shareLink}`;

    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  /* ================= INSTAGRAM SHARE ================= */

  const handleInstagramShare = async () => {
    try {
      await navigator.clipboard.writeText(
        shareLink
      );

      alert(
        "Link copied! Paste it in Instagram Story or DM."
      );
    } catch (error) {
      alert("Unable to copy link");
    }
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
            px-4
          "
        >
          <div
            className="
              bg-white
              w-full
              max-w-[360px]
              rounded-3xl
              p-6
              relative
              shadow-2xl
              animate-in
              fade-in
              zoom-in-95
            "
          >
            {/* CLOSE BUTTON */}

            <button
              onClick={() =>
                setShowShare(false)
              }
              className="
                absolute
                top-4
                right-4
                w-8
                h-8
                rounded-full
                bg-gray-100
                flex
                items-center
                justify-center
                hover:bg-gray-200
                transition
              "
            >
              <X size={16} />
            </button>

            {/* TITLE */}

            <div className="text-center">
              <h2 className="text-xl font-bold text-gray-900">
                Share Business
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Scan or share this profile
              </p>
            </div>

            {/* QR CODE */}

            <div className="flex justify-center items-center mt-6">
              <div
                className="
                  bg-white
                  p-4
                  rounded-2xl
                  border
                  border-gray-200
                  shadow-md
                "
              >
                <QRCode
                  value={shareLink}
                  size={170}
                />
              </div>
            </div>

            {/* LINK */}

            <div
              className="
                mt-5
                bg-gray-100
                rounded-xl
                px-3
                py-3
                text-xs
                text-gray-700
                break-all
                text-center
              "
            >
              {shareLink}
            </div>

            {/* SHARE BUTTONS */}

            <div className="grid grid-cols-3 gap-3 mt-5">
              {/* WHATSAPP */}

              <button
                onClick={handleWhatsappShare}
                className="
                  flex
                  flex-col
                  items-center
                  justify-center
                  gap-2
                  py-3
                  rounded-2xl
                  bg-green-50
                  hover:scale-[1.03]
                  transition
                "
              >
                <div
                  className="
                    w-11
                    h-11
                    rounded-full
                    bg-green-500
                    text-white
                    flex
                    items-center
                    justify-center
                    shadow
                  "
                >
                  <MessageCircle size={20} />
                </div>

                <span className="text-xs font-medium">
                  WhatsApp
                </span>
              </button>

              {/* INSTAGRAM */}

              <button
                onClick={handleInstagramShare}
                className="
                  flex
                  flex-col
                  items-center
                  justify-center
                  gap-2
                  py-3
                  rounded-2xl
                  bg-pink-50
                  hover:scale-[1.03]
                  transition
                "
              >
                <div
                  className="
                    w-11
                    h-11
                    rounded-full
                    bg-gradient-to-tr
                    from-pink-500
                    via-red-500
                    to-yellow-500
                    text-white
                    flex
                    items-center
                    justify-center
                    shadow
                  "
                >
                  <Instagram size={20} />
                </div>

                <span className="text-xs font-medium">
                  Instagram
                </span>
              </button>

              {/* COPY */}

              <button
                onClick={handleCopy}
                className="
                  flex
                  flex-col
                  items-center
                  justify-center
                  gap-2
                  py-3
                  rounded-2xl
                  bg-blue-50
                  hover:scale-[1.03]
                  transition
                "
              >
                <div
                  className="
                    w-11
                    h-11
                    rounded-full
                    bg-blue-500
                    text-white
                    flex
                    items-center
                    justify-center
                    shadow
                  "
                >
                  <Copy size={20} />
                </div>

                <span className="text-xs font-medium">
                  Copy
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}