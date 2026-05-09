import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  Linking,
} from "react-native";
import ServicesSection from "./Servicessection";

const { width } = Dimensions.get("window");

export default function AboutSection({ selectedService, setSelectedService }: any) {
  const [activeTab, setActiveTab] = useState("about");

  const data = {
    services: [
      {
        title: "Corporate Law",
        short: "Mergers, compliance & governance",
        full: "We provide end-to-end corporate legal solutions including mergers & acquisitions, regulatory compliance, corporate structuring, and governance frameworks tailored to businesses of all sizes.",
        price: 150,
        images: [
          "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",
        ],
      },
      {
        title: "Family Law",
        short: "Divorce, custody & settlements",
        full: "Handling sensitive family matters including divorce, alimony, child custody, and dispute resolution with a client-first empathetic approach.",
        price: 120,
        images: [
          "https://images.unsplash.com/photo-1528747045269-390fe33c19a3",
        ],
      },
    ],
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
    { key: "about", label: "ABOUT US" },
    { key: "services", label: "CORE SERVICES" },
    { key: "location", label: "PHOTOS & LOCATION" },
  ];

  return (
    <View style={styles.container}>
      {/* Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabBar}>
        {tabs.map((tab) => (
          <TouchableOpacity key={tab.key} onPress={() => setActiveTab(tab.key)} style={styles.tabButton}>
            <Text style={[styles.tabText, activeTab === tab.key && styles.tabTextActive]}>
              {tab.label}
            </Text>
            {activeTab === tab.key && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* About */}
      {activeTab === "about" && (
        <View style={{ paddingVertical: 10 }}>
          <Text style={styles.heading}>The Luminous Beta</Text>
          <Text style={styles.paragraph}>
            Sia’s work centers on the philosophy that digital spaces should breathe.
          </Text>
          <Text style={styles.paragraph}>
            At Chronos, she leads the visual trajectory of our Digital Atmosphere.
          </Text>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>View Portfolio</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Services */}
      {activeTab === "services" && (
        <ServicesSection
          services={data.services}
          selectedService={selectedService}
          setSelectedService={setSelectedService}
        />
      )}

      {/* Photos & Location */}
      {activeTab === "location" && (
        <View style={{ paddingVertical: 10 }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.photoScroll}>
            {data.photos.map((img, i) => (
              <Image key={i} source={{ uri: img }} style={styles.photo} />
            ))}
          </ScrollView>

          <View style={styles.locationContainer}>
            <Text style={styles.locationText}>{data.location.address}</Text>
            <TouchableOpacity
              style={styles.directionButton}
              onPress={() =>
                Linking.openURL(`https://www.google.com/maps?q=${data.location.lat},${data.location.lng}`)
              }
            >
              <Text style={styles.directionText}>Directions</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#fff", borderRadius: 20, padding: 15, marginVertical: 10 },
  tabBar: { marginBottom: 10 },
  tabButton: { marginRight: 20, alignItems: "center" },
  tabText: { fontSize: 12, color: "#999" },
  tabTextActive: { color: "#006397", fontWeight: "bold" },
  tabIndicator: { height: 3, backgroundColor: "#006397", width: "100%", marginTop: 3, borderRadius: 2 },
  heading: { fontSize: 18, fontWeight: "700", marginBottom: 5 },
  paragraph: { fontSize: 12, color: "#555", marginBottom: 5 },
  button: { backgroundColor: "#000", paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20, marginTop: 5 },
  buttonText: { color: "#fff", fontSize: 12 },
  photoScroll: { marginVertical: 10 },
  photo: { width: 100, height: 80, borderRadius: 10, marginRight: 10 },
  locationContainer: { marginTop: 10, backgroundColor: "#f0f0f0", padding: 10, borderRadius: 15, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  locationText: { fontSize: 12, color: "#333", flex: 1 },
  directionButton: { backgroundColor: "#2f80ed", paddingVertical: 5, paddingHorizontal: 8, borderRadius: 10 },
  directionText: { color: "#fff", fontSize: 12 },
});