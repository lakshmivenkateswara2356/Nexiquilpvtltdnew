import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

const CalendarIcon = require("../../assets/images/coloryhivimgs/appointments/calandewr.png");
const LocationIcon = require("../../assets/images/coloryhivimgs/appointments/loction.png");

export default function BookingPanel({
  selectedDate,
  selectedSlot,
  setSelectedSlot,
  meetingType,
  service,
  profile,
}: any) {
  const navigation = useNavigation<any>();

  const slots = ["09:00 AM", "10:30 AM", "01:00 PM", "02:30 PM"];

  // ✅ FIXED: match MeetingType component values
  const meetingDetails: any = {
    phone: "Direct Call",
    virtual: "Zoom / Meet",
    inPerson: "Banjara Hills Office",
  };

  const formatDate = (date: Date | null) => {
    if (!date) return "--";
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    });
  };

  const handleConfirm = () => {
    if (!service) {
      Alert.alert("Error", "Please select a service");
      return;
    }

    if (!selectedDate) {
      Alert.alert("Error", "Please select a date");
      return;
    }

    if (!selectedSlot) {
      Alert.alert("Error", "Please select a time slot");
      return;
    }

    if (!meetingType) {
      Alert.alert("Error", "Please select meeting type");
      return;
    }

    const payload = {
      service,
      profile,
      booking: {
        date: selectedDate.toISOString(),
        slot: selectedSlot,
        meetingType,
      },
    };

    console.log("BOOKING DATA:", payload);

    navigation.navigate("PaymentDetails", payload);
  };

  // ✅ FIXED: added meetingType
  const isReady =
    !!selectedDate && !!selectedSlot && !!service && !!meetingType;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Available Slots</Text>

      {/* Slots */}
      <View style={styles.slotsContainer}>
        {slots.map((s) => (
          <TouchableOpacity
            key={s}
            onPress={() => setSelectedSlot(s)}
            style={[
              styles.slotButton,
              selectedSlot === s ? styles.slotSelected : styles.slotDefault,
            ]}
          >
            <Text
              style={[
                styles.slotText,
                selectedSlot === s && styles.slotTextSelected,
              ]}
            >
              {s}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.divider} />

      {/* SUMMARY */}
      <View style={styles.summaryContainer}>
        <Text style={styles.summaryTitle}>SUMMARY</Text>

        {/* Service */}
        <Text style={styles.label}>SERVICE</Text>
        <Text style={styles.value}>
          {service?.title || "Select a service"}
        </Text>

        {/* Date */}
        <View style={styles.row}>
          <Image source={CalendarIcon} style={styles.icon} />
          <Text style={styles.label}>DATE & TIME</Text>
        </View>
        <Text style={styles.value}>
          {formatDate(selectedDate)} • {selectedSlot || "--"}
        </Text>

        {/* Meeting */}
        <View style={styles.row}>
          <Image source={LocationIcon} style={styles.icon} />
          <Text style={styles.label}>MEETING</Text>
        </View>
        <Text style={styles.value}>
          {meetingType || "--"}
          {meetingType && ` • ${meetingDetails[meetingType]}`}
        </Text>

        {/* Confirm */}
        <TouchableOpacity
          disabled={!isReady}
          onPress={handleConfirm}
          style={[
            styles.confirmButton,
            isReady ? styles.confirmActive : styles.confirmDisabled,
          ]}
        >
          <Text
            style={[
              styles.confirmText,
              isReady ? styles.confirmTextActive : styles.confirmTextDisabled,
            ]}
          >
            Confirm Appointment
          </Text>
        </TouchableOpacity>

        <Text style={styles.encryptionText}>
          Your data is encrypted and secure.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 20,
  },
  title: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 10,
  },
  slotsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  slotButton: {
    width: "48%",
    paddingVertical: 10,
    borderRadius: 10,
    margin: 4,
    alignItems: "center",
  },
  slotDefault: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
  },
  slotSelected: {
    backgroundColor: "#2F7FB5",
    borderColor: "#2F7FB5",
  },
  slotText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#333",
  },
  slotTextSelected: {
    color: "#fff",
  },
  divider: {
    height: 1,
    backgroundColor: "#ccc",
    marginVertical: 10,
  },
  summaryContainer: {
    paddingVertical: 5,
  },
  summaryTitle: {
    fontSize: 11,
    fontWeight: "600",
    marginBottom: 5,
  },
  label: {
    fontSize: 11,
    fontWeight: "600",
    color: "#666",
  },
  value: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 5,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },
  icon: {
    width: 16,
    height: 16,
    marginRight: 6,
    resizeMode: "contain",
  },
  confirmButton: {
    marginTop: 12,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  confirmActive: {
    backgroundColor: "#2F7FB5",
  },
  confirmDisabled: {
    backgroundColor: "#ccc",
  },
  confirmText: {
    fontSize: 14,
    fontWeight: "600",
  },
  confirmTextActive: {
    color: "#fff",
  },
  confirmTextDisabled: {
    color: "#888",
  },
  encryptionText: {
    fontSize: 10,
    color: "#999",
    marginTop: 10,
    textAlign: "center",
  },
});