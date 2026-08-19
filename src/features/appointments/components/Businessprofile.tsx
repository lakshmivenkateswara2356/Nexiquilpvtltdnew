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

import { getServiceDetails } from "../../../core/api/serviceApi";

import QRCode from "react-qr-code";

export default function BusinessProfilePage() {
  const location = useLocation();

  const navigate = useNavigate();

  const { id } = useParams<{ id: string }>();

  /* ================= GET CARD DATA ================= */

  const cardData = location.state?.card;


  const [serviceDetails, setServiceDetails] =
  useState<any>(null);

const [pricingOptions, setPricingOptions] =
  useState<any[]>([]);


  const [selectedService, setSelectedService] =
  useState<any>(null);

   

console.log(
  "SERVICE ID =",
  selectedService?.id
);

  console.log(selectedService);

const [selectedPlan, setSelectedPlan] =
  useState<any>(null);

  useEffect(() => {
  console.log(
    "SELECTED PLAN =",
    selectedPlan
  );
}, [selectedPlan]);


const loadServiceDetails = async (
  serviceId: string
) => {
  try {
    console.log(
      "CALLING API FOR SERVICE:",
      serviceId
    );

    const response =
      await getServiceDetails(serviceId);

    if (response) {
      console.log(
        "SERVICE DETAILS",
        response
      );

      setServiceDetails(response);

      const plans =
        response?.pricingOptions || [];

      console.log(
        "PRICING OPTIONS FROM API",
        plans
      );

      setPricingOptions(plans);
      return;
    }
  } catch (error) {
    console.log(
      "SERVICE API NOTICE (Using profile fallback):",
      error
    );
  }

  // Graceful fallback details if API gateway is offline or 404
  const fallbackDetails = {
    serviceId: serviceId || "1",
    serviceName: businessData?.title || "Professional Service",
    businessName: businessData?.name || "K. Snehitha",
    averageRating: businessData?.rating || 4.7,
    totalReviews: businessData?.reviews || 124,
    pricingOptions: businessData?.pricingOptions || [
      { pricingOptionId: "p1", name: "Initial Strategy Call", price: 0, duration: "30 mins" },
      { pricingOptionId: "p2", name: "Full Consultation", price: 499, duration: "60 mins" },
    ],
  };

  setServiceDetails(fallbackDetails);
  setPricingOptions(fallbackDetails.pricingOptions);
};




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


  // serviceId must be the real service UUID from the API response.
  // ServiceDetailResponse uses field name "serviceId", not "id".
  const serviceId = serviceDetails?.serviceId || null;

  console.log(
  "FINAL SERVICE ID =",
  serviceId
);

    useEffect(() => {
  console.log(
    "BUSINESS ID:",
    businessData?.id
  );




  if (businessData?.id) {
    loadServiceDetails(
      businessData.id
    );
  }
}, [businessData]);

    useEffect(() => {
  if (
    !selectedService &&
    businessData?.services?.length
  ) {
    setSelectedService(
      businessData.services[0]
    );
  }
}, [businessData]);

  console.log("Business Data:", businessData);
console.log("Service Modes:", businessData?.serviceModes);
console.log(
  "Meeting Type Data:",
  businessData?.meetingTypes
);
console.log("SERVICE DETAILS STATE:", serviceDetails);
console.log(
  "PRICING OPTIONS STATE:",
  pricingOptions
);

  /* ================= STATES ================= */

  const [selectedDate, setSelectedDate] =
    useState<Date | null>(null);

  const [selectedSlot, setSelectedSlot] =
  useState<any>(null);

  const [meetingType, setMeetingType] =
    useState<string>("");


   useEffect(() => {
  if (
    !meetingType &&
    businessData?.meetingTypes?.length
  ) {
    setMeetingType(
      businessData.meetingTypes[0]
    );
  }
}, [businessData, meetingType]);

 

  const pricingOptionId =
  selectedPlan?.pricingOptionId || null;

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

  

  const handleSlotChange =
    useCallback((slot: string | null) => {
      setSelectedSlot(slot);
    }, []);

  

 const handleServiceChange =
  useCallback((service: any) => {
    setSelectedService(service);

    setSelectedPlan(null);
    setSelectedDate(null);
    setSelectedSlot(null);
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
        serviceDetails?.averageRating ?? businessData?.rating ?? 4.7,

      reviews:
        serviceDetails?.totalReviews ?? businessData?.reviews ?? 124,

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
    [businessData, serviceDetails]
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
  plans={pricingOptions}
  selected={selectedPlan}
  setSelected={setSelectedPlan}
/>

          <Calendar
  serviceId={serviceId}
  pricingOptionId={pricingOptionId}
  selectedDate={selectedDate}
  setSelectedDate={setSelectedDate}
  selectedSlot={selectedSlot}
  setSelectedSlot={setSelectedSlot}
/>
   
  

     <MeetingType
  meetingType={meetingType}
  setMeetingType={setMeetingType}
  serviceModes={businessData?.meetingTypes || []}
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
            serviceId={serviceId}
            availability={{}}
            selectedPlan={selectedPlan}
          />
          </div>
        </div>
      </div>

      {/* ================= EXTRA ================= */}

      <YouMayAlsoLike />

      <RatingsSection
        businessId={profile.id}
        serviceId={serviceId || undefined}
        initialRating={profile.rating}
        initialReviewCount={profile.reviews}
      />

      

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