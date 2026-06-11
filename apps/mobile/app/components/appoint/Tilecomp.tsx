import React, { useEffect, useState, memo } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  StyleSheet,
} from "react-native";

import Animated, {
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";

import {
  MapPin,
  Home,
  Heart,
  ArrowRight,
  Video,
  Laptop,
} from "lucide-react-native";

import { homeApiResponse } from "../../api/Homeapi";

const { width } = Dimensions.get("window");

/* =========================
   MAP API DATA
========================= */

const cards =
  homeApiResponse?.discoverySections?.eliteServices?.map(
    (item: any, index: number) => ({
      id: item.serviceId || index,
      title: item.serviceName,
      image: item.primaryImageUrl,

      profileImage:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",

      category: item.categoryName || "Elite",
      name: item.businessName || "Unknown",

      location: item.distanceInKm
        ? `${item.distanceInKm} km`
        : item.subCategoryName || "N/A",

      price: item.minPrice ?? 0,
      rating: item.averageRating ?? 0,

      meetingTypes: item.serviceModes || ["ONLINE"],
    })
  ) || [];

/* =========================
   ICON HELPER
========================= */

const getIcon = (type: string) => {
  const t = type.toLowerCase();

  if (t.includes("home")) return <Home size={10} color="black" />;

  if (t.includes("video"))
    return <Video size={10} color="black" />;

  return <Laptop size={10} color="black" />;
};

/* =========================
   POSITIONS
========================= */

const positions = {
  left: {
    translateX: -95,
    scale: 0.82,
    opacity: 0.55,
    zIndex: 1,
  },

  center: {
    translateX: 0,
    scale: 1,
    opacity: 1,
    zIndex: 3,
  },

  right: {
    translateX: 95,
    scale: 0.82,
    opacity: 0.55,
    zIndex: 1,
  },
};

/* =========================
   CARD
========================= */

const TileCard = memo(
  ({
    card,
    position,
    onNavigate,
  }: {
    card: any;
    position: keyof typeof positions;
    onNavigate?: (card: any) => void;
  }) => {
    const [fav, setFav] = useState(false);

    const animatedStyle = useAnimatedStyle(() => {
      return {
        transform: [
          {
            translateX: withTiming(
              positions[position].translateX,
              {
                duration: 600,
              }
            ),
          },
          {
            scale: withTiming(
              positions[position].scale,
              {
                duration: 600,
              }
            ),
          },
        ],

        opacity: withTiming(
          positions[position].opacity,
          {
            duration: 600,
          }
        ),

        zIndex: positions[position].zIndex,
      };
    });

    return (
      <Animated.View
        style={[
          styles.cardContainer,
          animatedStyle,
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => onNavigate?.(card)}
        >
          <Image
            source={{ uri: card.image }}
            style={styles.cardImage}
          />

          <View style={styles.overlay} />

          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>
              {card.category}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.heartBtn}
            onPress={() => setFav(!fav)}
          >
            <Heart
              size={14}
              color={fav ? "red" : "black"}
              fill={
                fav ? "red" : "transparent"
              }
            />
          </TouchableOpacity>

          <Image
            source={{
              uri: card.profileImage,
            }}
            style={styles.profile}
          />

          <View style={styles.content}>
            <Text style={styles.title}>
              {card.title}
            </Text>

            <Text style={styles.business}>
              {card.name}
            </Text>

            <View style={styles.locationRow}>
              <MapPin
                size={10}
                color="#ff4d4f"
              />

              <Text style={styles.location}>
                {card.location}
              </Text>
            </View>

            <Text style={styles.price}>
              ₹{card.price}
            </Text>

            <View style={styles.tags}>
              {card.meetingTypes.map(
                (
                  type: string,
                  index: number
                ) => (
                  <View
                    key={index}
                    style={styles.tag}
                  >
                    {getIcon(type)}

                    <Text
                      style={styles.tagText}
                    >
                      {type}
                    </Text>
                  </View>
                )
              )}
            </View>
          </View>

          <View style={styles.arrowBtn}>
            <ArrowRight
              size={12}
              color="white"
            />
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  }
);

/* =========================
   MAIN COMPONENT
========================= */

export default function TileComp({
  onNavigate,
}: {
  onNavigate?: (card: any) => void;
}) {
  const [index, setIndex] = useState(0);

 useEffect(() => {
  if (!cards.length) return;

  const interval = setInterval(() => {
    setIndex(
      (prev) =>
        (prev + 1) % cards.length
    );
  }, 2500);

  return () =>
    clearInterval(interval);
}, []);

  if (!cards.length) {
    return null;
  }

  const getCard = (offset: number) =>
    cards[
      (index + offset + cards.length) %
        cards.length
    ];

  const visibleCards = [
  {
    position: "left",
    card: getCard(-1),
  },

  {
    position: "center",
    card: getCard(0),
  },

  {
    position: "right",
    card: getCard(1),
  },
];

  return (
    <View style={styles.wrapper}>
      {visibleCards.map(
        ({ card, position }: any) => (
          <TileCard
            key={`${position}-${card.id}`}
            card={card}
            position={position}
            onNavigate={onNavigate}
          />
        )
      )}
    </View>
  );
}

/* =========================
   STYLES
========================= */

const styles = StyleSheet.create({
  wrapper: {
    height: 340,
    justifyContent: "center",
    alignItems: "center",
  },

  cardContainer: {
    position: "absolute",
  },

  cardImage: {
    width: 260,
    height: 320,
    borderRadius: 28,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 28,
    backgroundColor: "rgba(0,0,0,0.35)",
  },

  categoryBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor: "rgba(255,255,255,0.3)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 50,
  },

  categoryText: {
    color: "white",
    fontSize: 10,
  },

  heartBtn: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },

  profile: {
    position: "absolute",
    bottom: 110,
    left: 12,
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "white",
  },

  content: {
    position: "absolute",
    bottom: 15,
    left: 15,
    right: 15,
  },

  title: {
    color: "white",
    fontWeight: "700",
    fontSize: 14,
  },

  business: {
    color: "white",
    fontSize: 11,
    marginTop: 3,
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },

  location: {
    color: "white",
    marginLeft: 4,
    fontSize: 10,
  },

  price: {
    color: "white",
    fontWeight: "bold",
    fontSize: 22,
    marginTop: 4,
  },

  tags: {
    marginTop: 8,
    gap: 4,
  },

  tag: {
    alignSelf: "flex-start",
    backgroundColor: "white",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
  },

  tagText: {
    marginLeft: 4,
    fontSize: 8,
  },

  arrowBtn: {
    position: "absolute",
    right: 12,
    bottom: 12,
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
});