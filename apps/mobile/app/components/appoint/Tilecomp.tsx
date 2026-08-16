import React, { useEffect, useState, memo } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import Animated, {
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";

import {
  MapPin,
  Heart,
  ArrowRight,
  Home,
  Video,
  Laptop,
} from "lucide-react-native";

import { BlurView } from "expo-blur";

import { getHomeData } from "../../app/services/homeapi";

/* ================= DATA ================= */

const normalizeHomeCards = (response: any) =>
  response?.discoverySections?.eliteServices?.map((item: any, index: number) => ({
    id: item.serviceId || index,
    title: item.serviceName,
    image: item.primaryImageUrl,
    category: item.categoryName || "GENERAL",
    name: item.businessName || "Provider",
    location: item.distanceInKm
      ? `${item.distanceInKm} km`
      : item.subCategoryName || "Nearby",
    price: item.minPrice ?? 0,
    rating: item.averageRating ?? 4.5,
    meetingTypes: item.serviceModes || ["Home Visit"],
  })) || [];

/* ================= ICON ================= */

const getIcon = (type: string) => {
  const t = type.toLowerCase();

  if (t.includes("home")) return <Home size={10} color="#000" />;
  if (t.includes("video")) return <Video size={10} color="#000" />;
  if (t.includes("virtual") || t.includes("online"))
    return <Laptop size={10} color="#000" />;

  return <Home size={10} color="#000" />;
};

/* ================= POSITIONS ================= */

const positions = {
  left: { translateX: -100, scale: 0.85, opacity: 0.45, zIndex: 1 },
  center: { translateX: 0, scale: 1, opacity: 1, zIndex: 3 },
  right: { translateX: 100, scale: 0.85, opacity: 0.45, zIndex: 1 },
};

/* ================= CARD ================= */

const TileCard = memo(({ card, position, onNavigate }: any) => {
  const [fav, setFav] = useState(false);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: withTiming(positions[position].translateX, {
          duration: 700,
        }),
      },
      {
        scale: withTiming(positions[position].scale, {
          duration: 700,
        }),
      },
    ],
    opacity: withTiming(positions[position].opacity, {
      duration: 700,
    }),
    zIndex: positions[position].zIndex,
  }));

  return (
    <Animated.View style={[styles.card, animatedStyle]}>
      <TouchableOpacity
        activeOpacity={0.95}
        style={styles.card}
        onPress={() => onNavigate?.(card)}
      >
        {/* IMAGE */}
        <Image source={{ uri: card.image }} style={styles.image} />

        {/* OVERLAY */}
        <View style={styles.overlay} />

        {/* CATEGORY */}
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{card.category}</Text>
        </View>

        {/* HEART */}
        <TouchableOpacity
          style={styles.heartBtn}
          onPress={() => setFav(!fav)}
        >
          <Heart
            size={18}
            color={fav ? "#ef4444" : "#000"}
            fill={fav ? "#ef4444" : "transparent"}
          />
        </TouchableOpacity>

        {/* PROFILE + RATING */}
        <View style={styles.profileRow}>
          <View>
            <Image
              source={{
                uri: `https://randomuser.me/api/portraits/women/${
                  (card.id + 10) % 50
                }.jpg`,
              }}
              style={styles.profile}
            />
            <View style={styles.onlineDot} />
          </View>

          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>⭐ {card.rating}</Text>
          </View>
        </View>

        {/* GLASS CONTENT */}
        <BlurView intensity={50} tint="dark" style={styles.glass}>
          <View style={styles.contentRow}>
            <View style={styles.left}>
              <Text style={styles.title} numberOfLines={1}>
                {card.title}
              </Text>

              <Text style={styles.name}>{card.name}</Text>

              <View style={styles.locationRow}>
                <MapPin size={11} color="#7C0002" />
                <Text style={styles.location}>{card.location}</Text>
              </View>

              <Text style={styles.priceLabel}>Price starts from</Text>

              <Text style={styles.price}>₹{card.price}</Text>
            </View>

            <View style={styles.tagsContainer}>
              {card.meetingTypes.map((type: string, idx: number) => (
                <View key={idx} style={styles.tag}>
                  {getIcon(type)}
                  <Text style={styles.tagText}>{type}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.arrowBtn}>
            <ArrowRight size={12} color="#fff" />
          </View>
        </BlurView>
      </TouchableOpacity>
    </Animated.View>
  );
});

/* ================= MAIN ================= */

export default function TileComp({ onNavigate }: any) {
  const [cards, setCards] = useState<any[]>([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const response = await getHomeData();
        setCards(normalizeHomeCards(response));
      } catch (error) {
        console.error("HOME DATA ERROR:", error);
      }
    };

    loadHomeData();
  }, []);

  useEffect(() => {
    if (!cards.length) return;

    const timer = setInterval(() => {
      setCurrent((p) => (p + 1) % cards.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [cards.length]);

  const getCard = (offset: number) =>
    cards[(current + offset + cards.length) % cards.length];

  if (!cards.length) {
    return null;
  }

  return (
    <View style={styles.wrapper}>
      <TileCard card={getCard(-1)} position="left" onNavigate={onNavigate} />
      <TileCard card={getCard(0)} position="center" onNavigate={onNavigate} />
      <TileCard card={getCard(1)} position="right" onNavigate={onNavigate} />
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  wrapper: {
    height: 300,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    width: 190,
    height: 240,
    borderRadius: 40,
    overflow: "hidden",
    position: "absolute",
  },

  image: {
    width: "100%",
    height: "100%",
    
    position: "absolute",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.55)",
  },

  categoryBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor: "rgba(255,255,255,0.35)",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },

  categoryText: {
    color: "#fff",
    fontSize: 9,
    fontWeight: "600",
  },

  heartBtn: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },

  profileRow: {
    position: "absolute",
    bottom: 109,
    left: 15,
    right: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  profile: {
    width: 40,
    height: 40,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: "#fff",
  },

  onlineDot: {
    position: "absolute",
    bottom: 2,
    left: 2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#22c55e",
    borderWidth: 2,
    borderColor: "#fff",
  },

  ratingBadge: {
    backgroundColor: "#fff",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },

  ratingText: {
    color: "#000",
    fontSize: 8,
  },

  glass: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 130,
    padding: 15,
  },

  contentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  left: {
    flex: 1,
    paddingRight: 10,
  },

  title: {
    color: "#fff",
    fontSize: 10,
     marginTop:13,
    fontWeight: "700",
  },

  name: {
    color: "#ddd",
    fontSize: 9,
    marginTop: 2,
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  location: {
    color: "#fff",
    fontSize: 8,
    marginLeft: 4,
  },

  priceLabel: {
    color: "#ddd",
    fontSize: 7,
    marginTop: 2,
  },

  price: {
    color: "#fff",
    fontSize: 15,
   
    fontWeight: "bold",
  },

  tagsContainer: {
    alignItems: "flex-end",
    marginTop:14,
  },

  tag: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 5,
    paddingVertical: 4,
    marginBottom: 4,
     
  },

  tagText: {
    fontSize: 6,
    marginLeft: 4,
    
    color: "#000",
  },

  arrowBtn: {
    position: "absolute",
    right: 15,
    bottom: 15,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
});