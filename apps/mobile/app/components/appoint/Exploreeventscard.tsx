import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ScrollView,
  TextInput,
} from "react-native";

import { useRouter } from "expo-router";

import ServiceCard from "../appoint/Serviececard";
import { getServices } from "../../app/services/ServieceAPi";

export default function ExploreServices() {
  const router = useRouter();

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

  useEffect(() => {
    let data = [...services];

    if (search) {
      data = data.filter((item) =>
        item?.title
          ?.toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (type !== "All") {
      data = data.filter((item) =>
        item?.category
          ?.toLowerCase()
          .includes(type.toLowerCase())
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

  const handlePress = (item: any) => {
    router.push({
      pathname: "/Businessprofilepage",
      params: {
        profile: JSON.stringify(item),
      },
    });
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>
          Instant Scheduling Services
        </Text>

        <View style={styles.divider} />

        <Text style={styles.desc}>
          CALOR’YE HIVE is a unified lifestyle platform
          combining NUTRITION, STYLE, and EXPERIENCES.
        </Text>
      </View>

      {/* SEARCH */}
      <TextInput
        placeholder="Search services..."
        value={search}
        onChangeText={setSearch}
        style={styles.search}
      />

      {/* FILTERS */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
      >
        {[
          "All",
          "Beauty",
          "Fitness",
          "IT",
          "Medical",
        ].map((item) => (
          <Text
            key={item}
            style={[
              styles.filter,
              type === item &&
                styles.activeFilter,
            ]}
            onPress={() => setType(item)}
          >
            {item}
          </Text>
        ))}
      </ScrollView>

      {/* SERVICES HORIZONTAL SCROLL */}
      <Text style={styles.sectionTitle}>
        Services Near You To Try Now
      </Text>

      <FlatList
        data={filtered}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) =>
          `${item?.id || index}`
        }
        contentContainerStyle={
          styles.horizontalList
        }
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <ServiceCard
              data={item}
              onPress={() =>
                handlePress(item)
              }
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
        keyExtractor={(item, index) =>
          `top-${item?.id || index}`
        }
        numColumns={2}
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={
          topPicks.length > 1
            ? styles.row
            : undefined
        }
        renderItem={({ item }) => (
          <ServiceCard
            data={item}
            onPress={() =>
              handlePress(item)
            }
          />
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingHorizontal: 12,
    paddingTop: 10,
    marginTop:-60,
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
    fontSize: 16,
    fontWeight: "bold",
  },

  divider: {
    width: 40,
    height: 2,
    backgroundColor: "#ccc",
    marginVertical: 6,
  },

  desc: {
    fontSize: 12,
    color: "#555",
    lineHeight: 20,
  },

  search: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },

  filterContainer: {
    marginBottom: 15,
  },

  filter: {
    paddingHorizontal: 12,
    paddingVertical: 8,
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
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
    marginTop: 10,
  },

  horizontalList: {
    paddingBottom: 10,
    paddingRight: 12,
  },

  cardWrapper: {
    marginRight: 12,
  },

  row: {
    justifyContent: "space-between",
    marginBottom: 12,
  },
});