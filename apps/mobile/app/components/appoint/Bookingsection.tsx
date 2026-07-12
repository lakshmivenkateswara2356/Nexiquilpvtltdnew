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
import { router } from "expo-router";

const CalendarIcon = require("../../assets/images/coloryhivimgs/appointments/calandewr.png");
const LocationIcon = require("../../assets/images/coloryhivimgs/appointments/loction.png");

export default function BookingPanel({
  selectedDate,
  selectedSlot,
  setSelectedSlot,
  meetingType,
  pricingPlan,
  profile,
}: any) {
  const slots = [
    "09:00 AM",
    "10:30 AM",
    "01:00 PM",
    "02:30 PM",
    "04:00 PM",
    "05:30 PM",
  ];

  const meetingDetails: any = {
    Phone: "Direct Call",
    Virtual: "Zoom / Meet",
    "In-person": "Office Visit",
  };

  const formatDate = (date: Date | null) => {
    if (!date) return "--";

    return date.toLocaleDateString(
      "en-US",
      {
        weekday: "long",
        month: "short",
        day: "numeric",
      }
    );
  };

  const handleConfirm = () => {
    if (!pricingPlan) {
      Alert.alert(
        "Error",
        "Please select a pricing plan"
      );
      return;
    }

    if (!selectedDate) {
      Alert.alert(
        "Error",
        "Please select a date"
      );
      return;
    }

    if (!selectedSlot) {
      Alert.alert(
        "Error",
        "Please select a time slot"
      );
      return;
    }

    if (!meetingType) {
      Alert.alert(
        "Error",
        "Please select a meeting type"
      );
      return;
    }

    const payload = {
      businessId: profile?.id,

      pricingOptionId:
        pricingPlan?.pricingOptionId,

      pricingPlanName:
        pricingPlan?.displayName,

      amount: pricingPlan?.price,

      booking: {
        date:
          selectedDate.toISOString(),
        slot: selectedSlot,
        meetingType,
      },

      profile,
    };

    console.log(
      "BOOKING DATA:",
      payload
    );

    router.push({
      pathname: "/payment-details",
      params: {
        bookingData:
          JSON.stringify(payload),
      },
    });
  };

  const isReady =
    !!selectedDate &&
    !!selectedSlot &&
    !!pricingPlan &&
    !!meetingType;

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={
        false
      }
    >
      {/* ================= TITLE ================= */}

      <Text style={styles.title}>
        AVAILABLE SLOTS
      </Text>

      {/* ================= SLOTS ================= */}

      <View
        style={styles.slotsContainer}
      >
        {slots.map((slot) => (
          <TouchableOpacity
            key={slot}
            activeOpacity={0.8}
            onPress={() =>
              setSelectedSlot(slot)
            }
            style={[
              styles.slotButton,
              selectedSlot === slot &&
                styles.slotSelected,
            ]}
          >
            <Text
              style={[
                styles.slotText,
                selectedSlot === slot &&
                  styles.slotTextSelected,
              ]}
            >
              {slot}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.divider} />

      {/* ================= SUMMARY ================= */}

      <View
        style={styles.summaryContainer}
      >
        <Text
          style={styles.summaryTitle}
        >
          SUMMARY
        </Text>

        {/* Pricing Plan */}

        <Text style={styles.label}>
          PRICING PLAN
        </Text>

        <Text style={styles.value}>
          {pricingPlan?.displayName ||
            "Select a pricing plan"}
        </Text>

        {!!pricingPlan && (
          <>
            <Text
              style={
                styles.priceValue
              }
            >
              ₹{pricingPlan.price}
            </Text>

            <Text
              style={
                styles.durationText
              }
            >
              {
                pricingPlan.durationMinutes
              }{" "}
              Minutes Session
            </Text>
          </>
        )}

        {/* Date */}

        <View style={styles.row}>
          <Image
            source={CalendarIcon}
            style={styles.icon}
          />

          <Text style={styles.label}>
            DATE & TIME
          </Text>
        </View>

        <Text style={styles.value}>
          {formatDate(selectedDate)} •{" "}
          {selectedSlot || "--"}
        </Text>

        {/* Meeting Type */}

        <View style={styles.row}>
          <Image
            source={LocationIcon}
            style={styles.icon}
          />

          <Text style={styles.label}>
            MEETING TYPE
          </Text>
        </View>

        <Text style={styles.value}>
          {meetingType || "--"}

          {meetingType &&
            meetingDetails[
              meetingType
            ] &&
            ` • ${
              meetingDetails[
                meetingType
              ]
            }`}
        </Text>

        {/* Confirm Button */}

        <TouchableOpacity
          disabled={!isReady}
          onPress={handleConfirm}
          style={[
            styles.confirmButton,
            isReady
              ? styles.confirmActive
              : styles.confirmDisabled,
          ]}
        >
          <Text
            style={[
              styles.confirmText,
              isReady
                ? styles.confirmTextActive
                : styles.confirmTextDisabled,
            ]}
          >
            Confirm Appointment
          </Text>
        </TouchableOpacity>

        <Text
          style={
            styles.encryptionText
          }
        >
          Your data is encrypted and
          secure.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },

  title: {
    fontSize: 14,
    fontWeight: "700",
    color: "#4A4A4A",
    textTransform: "uppercase",
    marginBottom: 16,
  },

  slotsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent:
      "space-between",
  },

  slotButton: {
    width: "31%",
    height: 42,
    marginBottom: 10,

    backgroundColor:
      "#FFFFFF",

    borderWidth: 1,
    borderColor: "#E8E8E8",

    borderRadius: 999,

    justifyContent: "center",
    alignItems: "center",
  },

  slotSelected: {
    backgroundColor: "#2F8CC8",
    borderColor: "#2F8CC8",

    shadowColor: "#2F8CC8",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,

    elevation: 5,
  },

  slotText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#333333",
  },

  slotTextSelected: {
    color: "#FFFFFF",
  },

  divider: {
    height: 1,
    backgroundColor: "#EFEFEF",
    marginVertical: 16,
  },

  summaryContainer: {
    paddingTop: 4,
  },

  summaryTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#555",
    marginBottom: 10,
  },

  label: {
    fontSize: 11,
    fontWeight: "600",
    color: "#7A7A7A",
    marginBottom: 3,
  },

  value: {
    fontSize: 14,
    fontWeight: "600",
    color: "#222",
    marginBottom: 10,
  },

  priceValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2F8CC8",
    marginBottom: 4,
  },

  durationText: {
    fontSize: 12,
    color: "#666",
    marginBottom: 12,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    marginBottom: 2,
  },

  icon: {
    width: 16,
    height: 16,
    resizeMode: "contain",
    marginRight: 6,
  },

  confirmButton: {
    marginTop: 12,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  confirmActive: {
    backgroundColor: "#2F8CC8",
  },

  confirmDisabled: {
    backgroundColor: "#D9D9D9",
  },

  confirmText: {
    fontSize: 15,
    fontWeight: "700",
  },

  confirmTextActive: {
    color: "#FFFFFF",
  },

  confirmTextDisabled: {
    color: "#888888",
  },

  encryptionText: {
    textAlign: "center",
    fontSize: 11,
    color: "#999",
    marginTop: 12,
  },
});