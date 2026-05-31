"use client";

import {
  useState,
  useCallback,
  useMemo,
  useEffect,
} from "react";

import {
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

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

export default function BusinessProfilePage() {
  const location = useLocation();

  const navigate = useNavigate();

  const { id } = useParams<{ id: string }>();

  /* ================= GET CARD DATA ================= */

  const cardData = location.state?.card;

  /* ================= MOCK BUSINESS DATABASE ================= */

  const demoProfiles: Record<string, any> = {
    1: {
      id: "1",

      title: "Beautician",

      name: "K. Snehitha",

      image:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",

      cover:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",

      rating: 4.7,

      location:
        "Banjara Hills, Hyderabad",

      price: "500",

      category: "Beauty",

      reviews: 124,

      bookings: 240,

      experience: "4 Years",

      response: "5 mins",

      about:
        "Professional beautician specializing in bridal makeup, skin care, hair styling, and home beauty services.",

      services: [
        {
          id: 1,
          name: "Bridal Makeup",
          price: "₹2999",
          duration: "2 Hours",
        },

        {
          id: 2,
          name: "Hair Styling",
          price: "₹799",
          duration: "45 mins",
        },

        {
          id: 3,
          name: "Facial Treatment",
          price: "₹1499",
          duration: "1 Hour",
        },
      ],
    },

    2: {
      id: "2",

      title: "Beautician",

      name: "K. Snehitha",

      image:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",

      cover:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",

      rating: 4.6,

      location:
        "Banjara Hills, Hyderabad",

      price: "700",

      category: "Beauty",

      reviews: 98,

      bookings: 180,

      experience: "3 Years",

      response: "10 mins",

      about:
        "Certified beauty expert providing luxury beauty and wellness experiences at home.",

      services: [
        {
          id: 1,
          name: "Hair Spa",
          price: "₹999",
          duration: "1 Hour",
        },

        {
          id: 2,
          name: "Skin Glow Facial",
          price: "₹1299",
          duration: "1 Hour",
        },
      ],
    },

    3: {
      id: "3",

      title:
        "Attorney & Law Services",

      name: "Adv. Priya Sharma",

      image:
        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",

      cover:
        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",

      rating: 4.8,

      location: "Hyderabad",

      price: "999",

      category: "Legal",

      reviews: 312,

      bookings: 410,

      experience: "8 Years",

      response: "15 mins",

      about:
        "Experienced legal advisor specializing in corporate law, family disputes, documentation, and legal consultation.",

      services: [
        {
          id: 1,
          name: "Legal Consultation",
          price: "₹999",
          duration: "45 mins",
        },

        {
          id: 2,
          name: "Property Verification",
          price: "₹2499",
          duration: "2 Hours",
        },

        {
          id: 3,
          name: "Agreement Drafting",
          price: "₹1499",
          duration: "1 Hour",
        },
      ],
    },

    4: {
      id: "4",

      title:
        "Attorney & Law Services",

      name: "Adv. Priya Sharma",

      image:
        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",

      cover:
        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",

      rating: 4.9,

      location: "Hyderabad",

      price: "1200",

      category: "Legal",

      reviews: 440,

      bookings: 530,

      experience: "10 Years",

      response: "5 mins",

      about:
        "Senior advocate offering expert consultation for legal documentation and disputes.",

      services: [
        {
          id: 1,
          name: "Corporate Law Advice",
          price: "₹2999",
          duration: "1 Hour",
        },

        {
          id: 2,
          name: "Court Representation",
          price: "₹4999",
          duration: "Custom",
        },
      ],
    },
  };

  /* ================= FALLBACK ================= */

  const fallbackData =
    demoProfiles[id as string] || {
      id: id || "1",

      title: "Business Profile",

      name: "Business Owner",

      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",

      cover:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",

      rating: 4.8,

      location: "Hyderabad",

      price: "499",

      category: "Services",

      reviews: 120,

      bookings: 200,

      experience: "2 Years",

      response: "Fast",

      about:
        "Professional business services.",

      services: [],
    };

  /* ================= FINAL DATA ================= */

  const businessData =
    cardData || fallbackData;

  /* ================= STATES ================= */

  const [selectedDate, setSelectedDate] =
    useState<Date | null>(null);

  const [selectedSlot, setSelectedSlot] =
    useState<string | null>(null);

  const [meetingType, setMeetingType] =
    useState<string>("In-person");

  const [selectedService, setSelectedService] =
    useState<any>(
      businessData?.services?.[0] || null
    );

const [selectedPlan, setSelectedPlan] =
  useState(
    businessData?.pricingOptions?.[0] || null
  );

  const [showShare, setShowShare] =
    useState(false);

  const [isFavorite, setIsFavorite] =
    useState(false);

  const [notificationsOn, setNotificationsOn] =
    useState(false);

  /* ================= MOCK API ================= */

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

  /* ================= TOGGLES ================= */

  const toggleFavorite = () =>
    setIsFavorite((prev) => !prev);

  const toggleNotifications = () =>
    setNotificationsOn((prev) => !prev);

  /* ================= ACTIONS ================= */

  const handleAccount = () =>
    alert("Account");

  const handleInfo = () =>
    alert("Info");

  const handleShare = () =>
    setShowShare(true);

  /* ================= HANDLERS ================= */

  const handleDateChange =
    useCallback((date: Date | null) => {
      setSelectedDate(date);
    }, []);

  const handleSlotChange =
    useCallback((slot: string | null) => {
      setSelectedSlot(slot);
    }, []);

  const handleMeetingChange =
    useCallback((type: string) => {
      setMeetingType(type);
    }, []);

  const handleServiceChange =
    useCallback((service: any) => {
      setSelectedService(service);
    }, []);

  /* ================= PROFILE ================= */

  const profile = useMemo(
    () => ({
      id:
        businessData?.id ||
        "default-id",

      businessName:
        businessData?.title ||
        "Business Name",

      ownerName:
        businessData?.name ||
        "Owner Name",

      image: businessData?.image,

      cover:
        businessData?.cover ||
        businessData?.image,

      rating:
        businessData?.rating || 4.5,

      reviews:
        businessData?.reviews || 120,

      bookings:
        businessData?.bookings || 200,

      experience:
        businessData?.experience ||
        "2 Years",

      response:
        businessData?.response ||
        "Fast",

      active: true,

      services: {
        phone: true,

        virtual: true,

        inPerson: true,
      },
    }),
    [businessData]
  );

  /* ================= SHARE LINK ================= */

  const shareLink = `${window.location.origin}/Business/${profile.id}`;

  /* ================= COPY ================= */

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        shareLink
      );

      alert("Link copied!");
    } catch (error) {
      alert("Unable to copy link");
    }
  };

  /* ================= WHATSAPP ================= */

  const handleWhatsappShare = () => {
    const text = `Check out ${profile.businessName} on our platform 👇\n${shareLink}`;

    window.open(
      `https://wa.me/?text=${encodeURIComponent(
        text
      )}`,
      "_blank"
    );
  };

  /* ================= INSTAGRAM ================= */

  const handleInstagramShare =
    async () => {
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
            onClick={
              toggleNotifications
            }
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
        {/* MOBILE PROFILE */}

        <div className="lg:hidden">
          <BusinessProfileCard
            profile={profile}
          />
        </div>

        {/* LEFT */}

        <div
          className="
            w-full
            lg:col-span-8
            flex
            flex-col
            
            gap-4
            
          "
        >
          {/* ABOUT SECTION */}

          <AboutSection
            selectedService={
              selectedService
            }
            setSelectedService={
              handleServiceChange
            }
            businessData={businessData}
          />

          {/* SERVICES SECTION */}

          <div className="bg-white border rounded-[30px] p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-[22px] font-semibold">
                  Services Offered
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Services provided by{" "}
                  {businessData.name}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {businessData?.services?.map(
                (service: any) => {
                  const isSelected =
                    selectedService?.id ===
                    service.id;

                  return (
                    <button
                      key={service.id}
                      onClick={() =>
                        handleServiceChange(
                          service
                        )
                      }
                      className={`
                        w-full
                        border
                        rounded-2xl
                        p-4
                        flex
                        items-center
                        justify-between
                        text-left
                        transition-all
                        duration-300

                        ${
                          isSelected
                            ? "border-black bg-black text-white"
                            : "border-gray-200 hover:border-black"
                        }
                      `}
                    >
                      <div>
                        <h3 className="font-semibold text-[16px]">
                          {service.name}
                        </h3>

                        <p
                          className={`
                            text-sm mt-1
                            ${
                              isSelected
                                ? "text-white/80"
                                : "text-gray-500"
                            }
                          `}
                        >
                          {service.duration}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="font-bold text-[18px]">
                          {service.price}
                        </p>
                      </div>
                    </button>
                  );
                }
              )}
            </div>
          </div>


            <PricingPlans
            selected={selectedPlan}
            setSelected={
              setSelectedPlan
            }
          />

          <Calendar
            selectedDate={selectedDate}
            setSelectedDate={
              handleDateChange
            }
            selectedSlot={
              selectedSlot
            }
            setSelectedSlot={
              handleSlotChange
            }
            availability={{}}
          />

        

          <MeetingType
            meetingType={meetingType}
            setMeetingType={
              handleMeetingChange
            }
          />
        </div>

        {/* RIGHT */}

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
          <div className="hidden lg:block">
            <BusinessProfileCard
              profile={profile}
            />
          </div>


<div className="lg:sticky
      lg:top-[20px]
      flex
      flex-col
      gap-6
      transition-all
      duration-300">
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
      </div>

      {/* ================= EXTRA ================= */}

      <YouMayAlsoLike />

      <RatingsSection />

      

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
            "
          >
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
              "
            >
              <X size={16} />
            </button>

            <div className="text-center">
              <h2 className="text-xl font-bold text-gray-900">
                Share Business
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Scan or share this profile
              </p>
            </div>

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

            <div className="grid grid-cols-3 gap-3 mt-5">
              <button
                onClick={
                  handleWhatsappShare
                }
                className="
                  flex
                  flex-col
                  items-center
                  justify-center
                  gap-2
                  py-3
                  rounded-2xl
                  bg-green-50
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
                  "
                >
                  <MessageCircle
                    size={20}
                  />
                </div>

                <span className="text-xs font-medium">
                  WhatsApp
                </span>
              </button>

              <button
                onClick={
                  handleInstagramShare
                }
                className="
                  flex
                  flex-col
                  items-center
                  justify-center
                  gap-2
                  py-3
                  rounded-2xl
                  bg-pink-50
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
                  "
                >
                  <Instagram
                    size={20}
                  />
                </div>

                <span className="text-xs font-medium">
                  Instagram
                </span>
              </button>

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