import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
} from "react-native";

type Service = {
  title: string;
  short: string;
  full: string;
  price: number;
  images: string[];
};

type Props = {
  services: Service[];
  selectedService: Service | null;
  setSelectedService?: (service: Service) => void; // ✅ made optional for safety
};

export default function ServicesSection({
  services = [],
  selectedService,
  setSelectedService,
}: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleSelectService = useCallback(
    (service: Service) => {
      if (typeof setSelectedService === "function") {
        setSelectedService(service);
      } else {
        console.error("❌ setSelectedService is not passed from parent");
      }
      setActiveIndex(null);
    },
    [setSelectedService]
  );

  // =========================
  // LIST VIEW
  // =========================
  if (activeIndex === null) {
    return (
      <ScrollView style={{ flex: 1 }}>
        {services.map((s, i) => {
          const isSelected = selectedService?.title === s.title;

          return (
            <TouchableOpacity
              key={i}
              onPress={() => setActiveIndex(i)}
              style={[
                styles.serviceCard,
                isSelected && styles.serviceCardSelected,
              ]}
            >
              <Image
                source={{ uri: s.images?.[0] }}
                style={styles.serviceImage}
              />

              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.serviceTitle}>{s.title}</Text>
                <Text style={styles.serviceShort}>{s.short}</Text>
              </View>

              {isSelected && <Text style={styles.selectedBadge}>✓</Text>}

              <Text style={styles.servicePrice}>₹{s.price}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    );
  }

  // =========================
  // DETAIL VIEW
  // =========================
  const s = services[activeIndex];

  if (!s) return null; // ✅ safety

  const isSelected = selectedService?.title === s.title;

  return (
    <View>
      <TouchableOpacity onPress={() => setActiveIndex(null)}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <View style={styles.serviceDetailCard}>
        <Image
          source={{ uri: s.images?.[0] }}
          style={styles.detailImage}
        />

        <Text style={styles.detailTitle}>{s.title}</Text>
        <Text style={styles.detailFull}>{s.full}</Text>

        <View style={styles.detailFooter}>
          <Text style={styles.detailPrice}>₹{s.price}</Text>

          <TouchableOpacity
            onPress={() => handleSelectService(s)}
            style={[
              styles.selectButton,
              isSelected && styles.selectButtonSelected,
            ]}
          >
            <Text style={styles.selectText}>
              {isSelected ? "Selected ✓" : "Select Service"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

// =========================
// STYLES
// =========================
const styles = StyleSheet.create({
  serviceCard: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5,
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 15,
    elevation: 2,
  },

  serviceCardSelected: {
    borderWidth: 2,
    borderColor: "#2F7FB5",
  },

  serviceImage: {
    width: 60,
    height: 60,
    borderRadius: 10,
  },

  serviceTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },

  serviceShort: {
    fontSize: 12,
    color: "#777",
  },

  servicePrice: {
    fontSize: 12,
    fontWeight: "600",
    color: "#333",
  },

  selectedBadge: {
    color: "#2F7FB5",
    fontWeight: "bold",
    marginRight: 5,
  },

  backText: {
    fontSize: 14,
    color: "#2f80ed",
    marginBottom: 10,
  },

  serviceDetailCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 10,
    elevation: 3,
    marginTop: 10,
  },

  detailImage: {
    width: "100%",
    height: 150,
    borderRadius: 10,
    marginBottom: 10,
  },

  detailTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 5,
  },

  detailFull: {
    fontSize: 12,
    color: "#555",
    marginBottom: 10,
  },

  detailFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  detailPrice: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },

  selectButton: {
    backgroundColor: "#2F7FB5",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
  },

  selectButtonSelected: {
    backgroundColor: "#4CAF50",
  },

  selectText: {
    color: "#fff",
    fontSize: 12,
  },
});