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

export default function HomeScreen() {
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [meetingType, setMeetingType] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);

  // ✅ Dummy services (you can replace with API later)
  const services = [
    {
      title: "Haircut",
      short: "Quick stylish cut",
      full: "Professional haircut with styling and finishing.",
      price: 200,
      images: ["https://via.placeholder.com/150"],
    },
    {
      title: "Facial",
      short: "Glow treatment",
      full: "Deep cleansing facial for glowing skin.",
      price: 500,
      images: ["https://via.placeholder.com/150"],
    },
  ];

  return (
    <ScrollView>

      <Headder/>

      {/* ✅ Business Profile */}
      <BusinessProfile />

      {/* ✅ About */}
      <AboutSection  
       services={services}
        selectedService={selectedService}
        setSelectedService={setSelectedService}/>

      {/* ✅ Services */}
    

      {/* ✅ Calendar */}
      <CalendarSection
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
      />

      {/* ✅ Meeting Type */}
      <MeetingTypeSection
        meetingType={meetingType}
        setMeetingType={setMeetingType}
      />

      {/* ✅ Booking Slots */}
     <BookingSection
  selectedDate={selectedDate}
  selectedSlot={selectedSlot}
  setSelectedSlot={setSelectedSlot}
  meetingType={meetingType}
  service={selectedService}
/>

      {/* ✅ Ratings */}
      <RatingsSection />

    </ScrollView>
  );
}