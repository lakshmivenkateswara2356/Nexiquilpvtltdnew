import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Linking,
} from "react-native";

export default function AboutSection({
  businessName,
}: {
  businessName?: string;
}) {
  const [activeTab, setActiveTab] =
    useState("about");

  const data = {
    photos: [
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",
      "https://images.unsplash.com/photo-1521791136064-7986c2920216",
      "https://images.unsplash.com/photo-1528747045269-390fe33c19a3",
    ],

    location: {
      address: "Banjara Hills, Hyderabad",
      lat: 17.4126,
      lng: 78.4482,
    },
  };

  const tabs = [
    {
      key: "about",
      label: "ABOUT",
    },
    {
      key: "gallery",
      label: "GALLERY",
    },
    {
      key: "location",
      label: "LOCATION",
    },
  ];

  return (
    <View style={styles.container}>
      {/* ================= TABS ================= */}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={
          false
        }
        style={styles.tabBar}
      >
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            onPress={() =>
              setActiveTab(tab.key)
            }
            style={styles.tabButton}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab.key &&
                  styles.tabTextActive,
              ]}
            >
              {tab.label}
            </Text>

            {activeTab === tab.key && (
              <View
                style={styles.tabIndicator}
              />
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* ================= ABOUT ================= */}

      {activeTab === "about" && (
        <View style={styles.content}>
          <Text style={styles.heading}>
            {businessName ||
              "Business Profile"}
          </Text>

          <Text style={styles.paragraph}>
            This professional service
            provider offers expert
            consultation and personalized
            guidance tailored to client
            requirements.
          </Text>

          <Text style={styles.paragraph}>
            Schedule appointments,
            choose suitable pricing
            packages, select your
            preferred meeting type, and
            book available time slots
            seamlessly.
          </Text>

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>
              Why Choose Us?
            </Text>

            <Text style={styles.infoText}>
              • Professional Expertise
            </Text>

            <Text style={styles.infoText}>
              • Flexible Scheduling
            </Text>

            <Text style={styles.infoText}>
              • Transparent Pricing
            </Text>

            <Text style={styles.infoText}>
              • Quick Response Times
            </Text>
          </View>
        </View>
      )}

      {/* ================= GALLERY ================= */}

      {activeTab === "gallery" && (
        <View style={styles.content}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={
              false
            }
          >
            {data.photos.map(
              (image, index) => (
                <Image
                  key={index}
                  source={{ uri: image }}
                  style={styles.photo}
                />
              )
            )}
          </ScrollView>
        </View>
      )}

      {/* ================= LOCATION ================= */}

      {activeTab === "location" && (
        <View style={styles.content}>
          <View
            style={
              styles.locationContainer
            }
          >
            <View
              style={{ flex: 1 }}
            >
              <Text
                style={
                  styles.locationTitle
                }
              >
                Business Location
              </Text>

              <Text
                style={
                  styles.locationText
                }
              >
                {
                  data.location
                    .address
                }
              </Text>
            </View>

            <TouchableOpacity
              style={
                styles.directionButton
              }
              onPress={() =>
                Linking.openURL(
                  `https://www.google.com/maps?q=${data.location.lat},${data.location.lng}`
                )
              }
            >
              <Text
                style={
                  styles.directionText
                }
              >
                Directions
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 15,
    marginVertical: 10,
  },

  tabBar: {
    marginBottom: 10,
  },

  tabButton: {
    marginRight: 24,
    alignItems: "center",
  },

  tabText: {
    fontSize: 12,
    color: "#8A8A8A",
    fontWeight: "500",
  },

  tabTextActive: {
    color: "#006397",
    fontWeight: "700",
  },

  tabIndicator: {
    height: 3,
    width: "100%",
    backgroundColor: "#006397",
    borderRadius: 20,
    marginTop: 4,
  },

  content: {
    paddingVertical: 10,
  },

  heading: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 5,
  },

  paragraph: {
    fontSize: 11,
    lineHeight: 18,
    color: "#6B7280",
    marginBottom: 6,
  },

  infoCard: {
    marginTop: 0,
    
    padding: 1,
    borderRadius: 14,
  },

  infoTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 6,
  },

  infoText: {
    fontSize: 11,
    color: "#4B5563",
    marginBottom: 3,
  },

  photo: {
    width: 140,
    height: 110,
    borderRadius: 14,
    marginRight: 10,
  },

  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F7F9FC",
    padding: 15,
    borderRadius: 16,
  },

  locationTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 4,
  },

  locationText: {
    fontSize: 13,
    color: "#6B7280",
  },

  directionButton: {
    backgroundColor: "#006397",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },

  directionText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 12,
  },
});