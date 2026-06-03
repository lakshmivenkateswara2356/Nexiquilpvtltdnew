import React, { useEffect, useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView,
} from "react-native";

import { useRouter } from "expo-router";
import TileComp from "../../components/appoint/Tilecomp";

const { width } = Dimensions.get("window");

/* ================= SAFE IMAGE HANDLER ================= */
const getImageSource = (img: any) => {
  if (!img) {
    return require("../../assets/images/coloryhivimgs/appointments/doctorcard.png");
  }

  if (typeof img === "string") {
    return { uri: img };
  }

  return img;
};

/* ================= SMALL CARD ================= */
const SmallCard = ({ card, onPress }: any) => {
  return (
    <TouchableOpacity
      style={styles.smallCard}
      onPress={() => onPress(card)}
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.tag}>{card.tag}</Text>
        <Text style={styles.title}>{card.title}</Text>
        <Text style={styles.location}>{card.location}</Text>
        <Text style={styles.startText}>STARTING FROM</Text>
        <Text style={styles.price}>₹{card.price}</Text>
      </View>

      <View style={styles.imageRow}>
        {card.images?.map((img: any, index: number) => (
          <Image
            key={index}
            source={getImageSource(img)}
            style={styles.smallImage}
          />
        ))}
      </View>
    </TouchableOpacity>
  );
};

/* ================= MAIN ================= */
export default function Appointmentdetails() {
  const router = useRouter();

  const [cards, setCards] = useState<any[]>([]);
  const [activeFilter, setActiveFilter] =
    useState("Elite Partners");

  useEffect(() => {
    setCards([
      {
        id: 1,
        type: "small",
        title: "Lawyer",
        location: "Jaipur",
        price: 500,
        tag: "Verified",
        images: [
          require("../../assets/images/coloryhivimgs/appointments/laywer.png"),
          require("../../assets/images/coloryhivimgs/appointments/doctorcard.png"),
        ],
      },
      {
        id: 2,
        type: "small",
        title: "IT Services",
        location: "Jaipur",
        price: 0,
        tag: "Popular",
        images: [
          require("../../assets/images/coloryhivimgs/appointments/doctorcard.png"),
          require("../../assets/images/coloryhivimgs/appointments/doctorcard.png"),
        ],
      },
    ]);
  }, []);

  const smallCards = useMemo(
    () => cards.filter((c) => c.type === "small"),
    [cards]
  );

  const handleNavigate = (card: any) => {
    const profile = {
      businessName: card.title,
      ownerName: card.name || "Service Provider",
      location: card.location || "India",
      price: card.price || 0,
      rating: card.rating || 4.5,
      category: card.category || card.title,
    };

    router.push({
      pathname: "/appoint/demobusiness",
      params: {
        profile: JSON.stringify(profile),
      },
    });
  };

  const filters = [
    "Elite Partners",
    "Immediate Fit",
    "Flexible",
    "Safe",
  ];

  return (
    <View style={styles.container}>
      {/* FILTERS */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {filters.map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => setActiveFilter(item)}
            style={[
              styles.filterBtn,
              activeFilter === item &&
                styles.activeFilter,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                activeFilter === item && {
                  color: "#fff",
                },
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* TILE CAROUSEL */}
      <TileComp onNavigate={handleNavigate} />

      {/* SMALL CARDS LIST */}
      <FlatList
        data={smallCards}
        keyExtractor={(item) =>
          item.id.toString()
        }
        contentContainerStyle={{
          paddingBottom: 100,
        }}
        renderItem={({ item }) => (
          <SmallCard
            card={item}
            onPress={handleNavigate}
          />
        )}
      />
    </View>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7F9",
    paddingTop: 10,
  },

  filterBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: "#fff",
    borderRadius: 20,
    marginHorizontal: 5,
  },

  activeFilter: {
    backgroundColor: "#2A88BF",
  },

  filterText: {
    fontSize: 12,
    color: "#333",
  },

  smallCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    margin: 10,
    padding: 10,
    borderRadius: 15,
    elevation: 3,
  },

  tag: {
    fontSize: 10,
    backgroundColor: "#000",
    color: "#fff",
    paddingHorizontal: 6,
    borderRadius: 10,
    alignSelf: "flex-start",
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
  },

  location: {
    fontSize: 12,
    color: "#555",
  },

  startText: {
    fontSize: 10,
  },

  price: {
    fontSize: 22,
    fontWeight: "bold",
  },

  imageRow: {
    flexDirection: "row",
  },

  smallImage: {
    width: 60,
    height: 100,
    borderRadius: 10,
    marginLeft: 5,
  },
});