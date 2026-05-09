import React, { useState, useMemo, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from "react-native";
import { useRoute } from "@react-navigation/native";

import Header from "../appoint/Header";
import AboutSection from "../appoint/Aboutsectionmb";
import Calendar from "../appoint/Calander";
import MeetingType from "../appoint/Meetingtype";
import BookingPanel from "../appoint/Bookingsection";
import RatingsSection from "./Ratings";
import YouMayAlsoLike from "./Suggestions";
import BusinessProfileCard from "./Businessprofilemob";

export default function BusinessProfilePage() {
  const route = useRoute();

  /* ✅ FIXED PARAM (handles both card & profile) */
  const cardData = route.params?.card || route.params?.profile;

  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [meetingType, setMeetingType] = useState("In-person");
  const [selectedService, setSelectedService] = useState(null);

  const handleDateChange = useCallback((date) => {
    setSelectedDate(date);
  }, []);

  const handleSlotChange = useCallback((slot) => {
    setSelectedSlot(slot);
  }, []);

  const handleMeetingChange = useCallback((type) => {
    setMeetingType(type);
  }, []);

  const handleServiceChange = useCallback((service) => {
    setSelectedService(service);
  }, []);

  /* ================= NO DATA ================= */
  if (!cardData) {
    return (
      <View style={styles.center}>
        <Text>No Business Data Found</Text>
      </View>
    );
  }

  /* ================= PROFILE MAPPING ================= */
  const profile = useMemo(
    () => ({
      id: cardData?.id,
      businessName: cardData?.businessName || cardData?.title,
      ownerName: cardData?.ownerName || cardData?.name || "Service Provider",
      category: cardData?.category || "General",

      image:
        cardData?.image ||
        cardData?.images?.[0] ||
        "https://images.unsplash.com/photo-1580489944761-15a19d654956",

      cover:
        cardData?.image ||
        cardData?.images?.[0] ||
        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",

      rating: cardData?.rating || 4.5,
      price: cardData?.price || 0,
      location: cardData?.location || "Not Available",

      reviews: 120,
      bookings: 200,
      experience: "2 Years",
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

  /* ================= UI ================= */
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* HEADER */}
      <Header cover={profile.cover} />

      {/* PROFILE CARD */}
      <BusinessProfileCard profile={profile} />

      {/* ABOUT / SERVICES */}
      <AboutSection
        selectedService={selectedService}
        setSelectedService={handleServiceChange}
        services={profile.services}
        businessName={profile.businessName}
      />

      {/* CALENDAR */}
      <Calendar
        selectedDate={selectedDate}
        setSelectedDate={handleDateChange}
      />

      {/* MEETING TYPE */}
      <MeetingType
        meetingType={meetingType}
        setMeetingType={handleMeetingChange}
      />

      {/* BOOKING */}
      <BookingPanel
        selectedDate={selectedDate}
        selectedSlot={selectedSlot}
        setSelectedSlot={handleSlotChange}
        meetingType={meetingType}
        profile={profile}
        service={selectedService}
      />

      {/* RATINGS */}
      <RatingsSection businessId={profile.id} />

      {/* SUGGESTIONS */}
      <YouMayAlsoLike currentId={profile.id} />
    </ScrollView>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});