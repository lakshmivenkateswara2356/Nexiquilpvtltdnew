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
import Business from "../../components/appoint/Demobusiness"
const { width } = Dimensions.get("window");

/* ================= SAFE IMAGE HANDLER ================= */
const getImageSource = (img: any) => {
  if (!img) {
    return require("../../assets/images/coloryhivimgs/appointments/doctorcard.png");
  }

  if (typeof img === "string") {
    return { uri: img };
  }

  return img; // require(...)
};

/* ================= SMALL CARD ================= */
const SmallCard = ({ card, onPress }: any) => {
  return (
    <TouchableOpacity style={styles.smallCard} onPress={() => onPress(card)}>
      <View style={{ flex: 1 }}>
        <Text style={styles.tag}>{card.tag}</Text>
        <Text style={styles.title}>{card.title}</Text>
        <Text style={styles.location}>{card.location}</Text>
        <Text style={styles.startText}>STARTING FROM</Text>
        <Text style={styles.price}>₹{card.price}</Text>
      </View>

      <View style={styles.imageRow}>
        {card.images?.map((img: any, index: number) => (
          <Image key={index} source={getImageSource(img)} style={styles.smallImage} />
        ))}
      </View>
    </TouchableOpacity>
  );
};

/* ================= FEATURED CARD ================= */
const FeaturedCard = ({ card, onPress }: any) => {
  return (
    <TouchableOpacity style={styles.featuredCard} onPress={() => onPress(card)}>
      <Image source={getImageSource(card.image)} style={styles.featuredImage} />
      <View style={styles.overlay} />

      <View style={styles.featuredContent}>
        <Text style={styles.category}>{card.category}</Text>
        <Text style={styles.featuredTitle}>{card.title}</Text>
        <Text style={styles.name}>{card.name}</Text>

        <View style={styles.rowBetween}>
          <Text style={styles.priceWhite}>₹{card.price || 500}</Text>
          <Text style={styles.rating}>⭐ {card.rating}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

/* ================= MAIN ================= */
export default function Appointmentdetails() {
  const router = useRouter();

  const [cards, setCards] = useState<any[]>([]);
  const [activeFilter, setActiveFilter] = useState("Elite Partners");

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

      /* ✅ FIXED FEATURED DATA */
      {
        id: 3,
        type: "featured",
        category: "Beauty",
        title: "Barber Shop",
        name: "Snehitha",
        rating: 4.7,
        price: 300,
        image: require("../../assets/images/coloryhivimgs/appointments/doctorcard.png"), // ✅ FIXED
      },
      {
        id: 4,
        type: "featured",
        category: "Home",
        title: "Electrician",
        name: "Ravi",
        rating: 4.5,
        price: 500,
        image: require("../../assets/images/coloryhivimgs/appointments/doctorcard.png"), // ✅ FIXED
      },
    ]);
  }, []);

  const smallCards = useMemo(
    () => cards.filter((c) => c.type === "small"),
    [cards]
  );

  const featuredCards = useMemo(
    () => cards.filter((c) => c.type === "featured"),
    [cards]
  );

  /* ✅ NAVIGATION */
  const handleNavigate = (card: any) => {
    const profile = {
      businessName: card.title,
      ownerName: card.name || "Service Provider",
      location: card.location || "India",
      price: card.price || 0,
      rating: card.rating || 4.5,
      category: card.category || card.title,
    };

    console.log("Navigating:", profile);

    router.push({
      pathname: "/appoint/demobusiness",
      params: {
        profile: JSON.stringify(profile),
      },
    });
  };

  const filters = ["Elite Partners", "Immediate Fit", "Flexible", "Safe"];

  return (
    <View style={styles.container}>
      {/* FILTERS */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {filters.map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => setActiveFilter(item)}
            style={[
              styles.filterBtn,
              activeFilter === item && styles.activeFilter,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                activeFilter === item && { color: "#fff" },
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* LIST */}
      <FlatList
        data={[...smallCards, ...featuredCards]}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) =>
          item.type === "small" ? (
            <SmallCard card={item} onPress={handleNavigate} />
          ) : (
            <FeaturedCard card={item} onPress={handleNavigate} />
          )
        }
      />
    </View>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4F7F9", paddingTop: 10 ,
    height: "100%",
    width: "100%",
    
  },

  filterBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: "#fff",
    borderRadius: 20,
    marginHorizontal: 5,
  },

  activeFilter: { backgroundColor: "#2A88BF" },

  filterText: { fontSize: 12, color: "#333" },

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
  },

  title: { fontSize: 18, fontWeight: "600" },
  location: { fontSize: 12, color: "#555" },
  startText: { fontSize: 10 },
  price: { fontSize: 22, fontWeight: "bold" },

  imageRow: { flexDirection: "row" },
  smallImage: { width: 60, height: 100, borderRadius: 10, marginLeft: 5 },

  featuredCard: {
    height:"330",
    margin: 10,
    borderRadius: 20,
    overflow: "hidden",
  },

  featuredImage: { width: "100%", height: "100%" },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
  },

  featuredContent: { position: "absolute", bottom: 10, left: 10 },

  category: { color: "#fff", fontSize: 10 },
  featuredTitle: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  name: { color: "#ddd", fontSize: 12 },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: width - 40,
  },

  priceWhite: { color: "#fff", fontSize: 18 },
  rating: { color: "#fff", fontSize: 12 },
});