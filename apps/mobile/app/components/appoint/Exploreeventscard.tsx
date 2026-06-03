import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  TextInput,
} from "react-native";

import { useRouter } from "expo-router"; // ✅ FIXED

import ServiceCard from "../appoint/Serviececard";
import { getServices } from "../../app/services/ServieceAPi";

export default function ExploreServices() {
  const router = useRouter(); // ✅ IMPORTANT

  const [services, setServices] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");

  useEffect(() => {
    getServices()
      .then((res: any) => {
        console.log("SERVICES:", res);
        setServices(res || []);
        setFiltered(res || []);
      })
      .catch((err) => {
        console.log("API ERROR:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  /* 🔥 FILTER LOGIC */
  useEffect(() => {
    let data = [...services];

    if (search) {
      data = data.filter((item) =>
        item?.title?.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (type !== "All") {
      data = data.filter((item) =>
        item?.category?.toLowerCase().includes(type.toLowerCase())
      );
    }

    setFiltered(data);
  }, [search, type, services]);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Loading...</Text>
      </View>
    );
  }

  const topPicks = services.slice(0, 6);

  // ✅ NAVIGATION HANDLER
  const handlePress = (item: any) => {
    console.log("CLICKED:", item);

    router.push({
      pathname: "/Businessprofilepage",
      params: { profile: JSON.stringify(item) },
    });
  };

  return (
    <ScrollView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Instant Scheduling Services</Text>

        <View style={styles.divider} />

        <Text style={styles.desc}>
          CALOR’YE HIVE is a unified lifestyle platform combining
          NUTRITION, STYLE, and EXPERIENCES.
        </Text>
      </View>

      {/* SEARCH */}
      <TextInput
        placeholder="Search services..."
        value={search}
        onChangeText={setSearch}
        style={styles.search}
      />

      {/* FILTER TYPES */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {["All", "Beauty", "Fitness", "IT", "Medical"].map((item) => (
          <Text
            key={item}
            style={[
              styles.filter,
              type === item && styles.activeFilter,
            ]}
            onPress={() => setType(item)}
          >
            {item}
          </Text>
        ))}
      </ScrollView>

      {/* MAIN LIST */}
      <Text style={styles.sectionTitle}>
        Services near you to try now
      </Text>

      <FlatList
        data={filtered}
        horizontal
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={{ width: 400 }}>
            <ServiceCard
              data={item}
              onPress={() => handlePress(item)} // ✅ FIXED
            />
          </View>
        )}
      />

      {/* TOP PICKS */}
      <Text style={styles.sectionTitle}>
        Top Picks For You
      </Text>

      <FlatList
        data={topPicks}
        keyExtractor={(item, index) => index.toString()}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <ServiceCard
            data={item}
            onPress={() => handlePress(item)} // ✅ FIXED
          />
        )}
      />
    </ScrollView>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7F9",
    padding: 10,
    height: "100%",
    paddingTop: 10,
    width: "100%",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  header: {
    marginBottom: 20,
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
  },

  divider: {
    width: 40,
    height: 2,
    backgroundColor: "#ccc",
    marginVertical: 6,
  },

  desc: {
    fontSize: 13,
    color: "#555",
  },

  search: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },

  filter: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#fff",
    borderRadius: 20,
    marginRight: 8,
    fontSize: 12,
  },

  activeFilter: {
    backgroundColor: "#2A88BF",
    color: "#fff",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginVertical: 10,
  },
});