import React, { useState, useMemo, useCallback } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useRoute } from "@react-navigation/native";

import Header from "../appoint/Header";
import AboutSection from "../appoint/Aboutsectionmb";
import Calendar from "../appoint/Calander";
import MeetingType from "../appoint/Meetingtype";
import BookingPanel from "../appoint/Bookingsection";
import YouMayAlsoLike from "./Suggestions";
import BusinessProfileCard from "./Businessprofilemob";
import PricingPlans from "../appoint/Pricingplan";

/* ================= IMAGE NORMALIZER ================= */

const normalizeImage = (item: any) => {
  return (
    item?.image ||
    item?.profileImage ||
    item?.avatar ||
    item?.thumbnail ||
    item?.images?.[0] ||
    null
  );
};

export default function BusinessProfilePage() {
  const route = useRoute<any>();

  const rawData = route?.params?.card || route?.params?.profile;

  let cardData: any = null;

  try {
    cardData =
      typeof rawData === "string"
        ? JSON.parse(rawData)
        : rawData;
  } catch (error) {
    console.log("PROFILE PARSE ERROR:", error);
    cardData = rawData;
  }

  if (!cardData) {
    return (
      <View style={styles.center}>
        <Text>No Business Data Found</Text>
      </View>
    );
  }

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [meetingType, setMeetingType] = useState("In-person");
  const [selectedPricingPlan, setSelectedPricingPlan] = useState(null);

  const handleDateChange = useCallback((date: any) => {
    setSelectedDate(date);
  }, []);

  const handleSlotChange = useCallback((slot: any) => {
    setSelectedSlot(slot);
  }, []);

  const handleMeetingChange = useCallback((type: string) => {
    setMeetingType(type);
  }, []);

  const handlePricingPlanChange = useCallback((plan: any) => {
    setSelectedPricingPlan(plan);
    setSelectedSlot(null);
  }, []);

  /* ================= PROFILE FIXED ================= */

  const profile = useMemo(() => {
    const image = normalizeImage(cardData);

    return {
      id: cardData?.id,

      businessName:
        cardData?.businessName ||
        cardData?.title ||
        "Business Name",

      ownerName:
        cardData?.ownerName ||
        cardData?.name ||
        "Service Provider",

      category: cardData?.category || "General",

      image: image || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",

      cover:
        cardData?.cover ||
        cardData?.banner ||
        cardData?.bannerImage ||
        image ||
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200",

      rating: Number(cardData?.rating) || 4.5,
      price: Number(cardData?.price) || 0,
      location: cardData?.location || "Not Available",
      reviews: Number(cardData?.reviews) || 120,
      bookings: Number(cardData?.bookings) || 200,
      experience: cardData?.experience || "2 Years",
      response: cardData?.response || "Fast",

      active: true,

      services: {
        phone: true,
        virtual: true,
        inPerson: true,
      },
    };
  }, [cardData]);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HEADER (BANNER FIX HERE) */}
      <Header cover={profile.cover} />

      <BusinessProfileCard profile={profile} />

      <AboutSection businessName={profile.businessName} />

      <Calendar
        selectedDate={selectedDate}
        setSelectedDate={handleDateChange}
      />

      <PricingPlans
        plans={cardData?.pricingOptions || []}
        selected={selectedPricingPlan}
        setSelected={handlePricingPlanChange}
      />

      <MeetingType
        meetingType={meetingType}
        setMeetingType={handleMeetingChange}
      />

      <BookingPanel
        selectedDate={selectedDate}
        selectedSlot={selectedSlot}
        setSelectedSlot={handleSlotChange}
        meetingType={meetingType}
        profile={profile}
        pricingPlan={selectedPricingPlan}
      />

      <YouMayAlsoLike currentId={profile.id} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f10505",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});