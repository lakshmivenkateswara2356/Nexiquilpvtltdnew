import { ScrollView } from "react-native";
import { useState } from "react";

import BusinessProfile from "@/components/appoint/Businessprofilemob";
import AboutSection from "@/components/appoint/Aboutsectionmb";
import ServicesSection from "@/components/appoint/Servicessection";
import CalendarSection from "@/components/appoint/Calander";
import MeetingTypeSection from "@/components/appoint/Meetingtype";
import BookingSection from "@/components/appoint/Bookingsection";
import Headder from "@/components/appoint/Header";
import RatingsSection from "@/components/appoint/Ratings";
import PricingPlans from "@/components/appoint/Pricingplan";

import { mockServiceDetails } from "@/api/servieceApi";

export default function HomeScreen() {
  const [selectedService, setSelectedService] =
    useState(null);

  const [selectedDate, setSelectedDate] =
    useState(null);

  const [meetingType, setMeetingType] =
    useState(null);

  const [selectedSlot, setSelectedSlot] =
    useState(null);

  const [
    selectedPricingPlan,
    setSelectedPricingPlan,
  ] = useState(null);

  /* ================= SERVICES ================= */

  const services = [
    {
      title: "Haircut",
      short: "Quick stylish cut",
      full:
        "Professional haircut with styling and finishing.",
      price: 200,
      images: [
        "https://via.placeholder.com/150",
      ],
    },
    {
      title: "Facial",
      short: "Glow treatment",
      full:
        "Deep cleansing facial for glowing skin.",
      price: 500,
      images: [
        "https://via.placeholder.com/150",
      ],
    },
  ];

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
    >
      {/* HEADER */}
      <Headder />

      {/* BUSINESS PROFILE */}
      <BusinessProfile  />

      {/* ABOUT */}
      <AboutSection
        services={services}
        selectedService={selectedService}
        setSelectedService={
          setSelectedService
        }
      />

      {/* CALENDAR */}
      <CalendarSection
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
      />

      {/* ================= PRICING PLANS ================= */}

      <PricingPlans
        plans={
          mockServiceDetails?.pricingOptions ||
          []
        }
        selected={selectedPricingPlan}
        setSelected={
          setSelectedPricingPlan
        }
      />

      {/* MEETING TYPE */}
      <MeetingTypeSection
        meetingType={meetingType}
        setMeetingType={setMeetingType}
      />

      {/* BOOKING */}
      <BookingSection
        selectedDate={selectedDate}
        selectedSlot={selectedSlot}
        setSelectedSlot={setSelectedSlot}
        meetingType={meetingType}
        service={selectedService}
        pricingPlan={selectedPricingPlan}
      />

      {/* RATINGS */}
      <RatingsSection />
    </ScrollView>
  );
}