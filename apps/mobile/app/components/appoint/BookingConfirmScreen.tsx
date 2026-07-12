import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";

export default function BookingConfirmScreen() {
  const { bookingData } = useLocalSearchParams();

  if (!bookingData) {
    return (
      <View style={styles.center}>
        <Text>No booking information found.</Text>
      </View>
    );
  }

  const data = JSON.parse(bookingData as string);

  const { service, profile, booking } = data;

  const [referenceId] = useState(
    `BK-${Date.now()}-${Math.floor(
      Math.random() * 1000
    )}`
  );

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString(
      "en-US",
      {
        weekday: "long",
        month: "short",
        day: "numeric",
      }
    );
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Success */}
      <View style={styles.successCircle}>
        <Text style={styles.tick}>✓</Text>
      </View>

      <Text style={styles.congrats}>
        Congratulations!
      </Text>

      <Text style={styles.title}>
        Appointment Confirmed!
      </Text>

      <Text style={styles.subtitle}>
        Your consultation has been
        successfully scheduled.
      </Text>

      {/* Card */}
      <View style={styles.card}>
        {/* Profile */}
        <View style={styles.profileSection}>
          {profile?.image ? (
            <Image
              source={{
                uri: profile.image,
              }}
              style={styles.avatar}
            />
          ) : (
            <View style={styles.avatarPlaceholder} />
          )}

          <Text style={styles.name}>
            {profile?.ownerName ||
              "Professional"}
          </Text>

          <Text style={styles.business}>
            {profile?.businessName}
          </Text>

          <Text style={styles.service}>
            {service?.title}
          </Text>
        </View>

        {/* Details */}
        <View style={styles.details}>
          <Text style={styles.sectionTitle}>
            Date & Time
          </Text>

          <Text style={styles.value}>
            {formatDate(booking.date)}
          </Text>

          <Text style={styles.value}>
            {booking.slot}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>
            Meeting Type
          </Text>

          <Text style={styles.value}>
            {booking.meetingType}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>
            Reference ID
          </Text>

          <Text style={styles.reference}>
            {referenceId}
          </Text>
        </View>
      </View>

      {/* Buttons */}

      <TouchableOpacity
        style={styles.blackButton}
      >
        <Text style={styles.buttonText}>
          Add To Calendar
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.grayButton}
        onPress={() =>
          router.replace("/(tabs)")
        }
      >
        <Text style={styles.grayText}>
          Return To Dashboard
        </Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        A confirmation email has been
        sent to your registered email.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: "#F6F8FB",
    alignItems: "center",
    flexGrow: 1,
    
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",

  },

  successCircle: {
    width: 50,
    height: 50,
    borderRadius: 35,
    backgroundColor: "#2F7FB5",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30,
  },

  tick: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },

  congrats: {
    marginTop: 9,
    color: "#777",
  },

  title: {
    fontSize: 19,
    fontWeight: "700",
    marginTop: 5,
    textAlign: "center",
  },

  subtitle: {
    marginTop: 6,
    fontSize:11,
    color: "#666",
    textAlign: "center",
  },

  card: {
    marginTop: 15,
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 24,
    overflow: "hidden",
  },

  profileSection: {
    backgroundColor: "#2F7FB5",
    alignItems: "center",
    padding: 25,
    height:"30%",
  },

  avatar: {
    width: 70,
    height: 70,
    borderRadius: 40,
  },

  avatarPlaceholder: {
    width: 70,
    height: 70,
    borderRadius: 40,
    backgroundColor: "#fff",
  },

  name: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 6,
  },

  business: {
    color: "#fff",
    marginTop: 4,
  },

  service: {
    color: "#fff",
    marginTop: 10,
  },

  details: {
    padding: 20,
  },

  sectionTitle: {
    color: "#777",
    fontSize: 11,
    marginBottom: 2,
  },

  value: {
    fontSize: 13,
    fontWeight: "600",
  },

  reference: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2F7FB5",
  },

  divider: {
    height: 1,
    backgroundColor: "#EEE",
    marginVertical: 16,
  },

  blackButton: {
    marginTop: 15,
    width: "100%",
    backgroundColor: "#000",
    paddingVertical: 11,
    borderRadius: 14,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },

  grayButton: {
    marginTop: 12,
    width: "100%",
    backgroundColor: "#E5E5E5",
    paddingVertical: 11,
    borderRadius: 14,
    alignItems: "center",
  },

  grayText: {
    color: "#333",
    fontWeight: "600",
  },

  footer: {
    marginTop: 14,
    textAlign: "center",
    color: "#999",
    fontSize: 10,
  },
});