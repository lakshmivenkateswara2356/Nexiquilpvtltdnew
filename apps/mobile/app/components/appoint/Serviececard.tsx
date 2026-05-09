import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import { BlurView } from "expo-blur";

interface Props {
  data?: any;
  navigation?: any;
}

export default function ServiceCard({ data, navigation }: Props) {
  const [fav, setFav] = useState(false);

  if (!data) return null;

  /* ✅ SAFE IMAGE HANDLER */
  const getImageSource = (img: any) => {
    if (!img || img === "") {
      return require("../../assets/images/coloryhivimgs/appointments/electricard.png"); // 👈 fallback
    }

    if (typeof img === "string") {
      return { uri: img };
    }

    return img;
  };

  /* ✅ SAFE PROFILE IMAGE */
  const getProfileImage = () => {
    const id = data?.id || Math.floor(Math.random() * 50);
    return {
      uri: `https://randomuser.me/api/portraits/women/${id % 50}.jpg`,
    };
  };

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.card}
      onPress={() =>
        navigation && navigation.navigate("Business", { card: data })
      }
    >
      {/* IMAGE */}
      <Image
        source={getImageSource(data?.image)}
        style={styles.image}
      />

      {/* OVERLAY */}
      <View style={styles.overlay} />

      {/* CATEGORY */}
      <View style={styles.categoryBox}>
        <Text style={styles.categoryText}>
          {data?.category || "General"}
        </Text>
      </View>

      {/* ❤️ FAVORITE */}
      <TouchableOpacity
        style={styles.heartBtn}
        onPress={(e) => {
          e.stopPropagation();
          setFav(!fav);
        }}
      >
        <Text style={{ color: fav ? "red" : "#555", fontSize: 16 }}>
          ♥
        </Text>
      </TouchableOpacity>

      {/* PROFILE IMAGE */}
      <Image source={getProfileImage()} style={styles.profile} />

      {/* GLASS CONTENT */}
      <BlurView intensity={40} tint="dark" style={styles.glass}>
        <View style={styles.content}>
          {/* TITLE + RATING */}
          <View style={styles.rowBetween}>
            <Text numberOfLines={1} style={styles.title}>
              {data?.title || "No Title"}
            </Text>

            <View style={styles.ratingBox}>
              <Text style={styles.rating}>
                ⭐ {data?.rating || "4.5"}
              </Text>
            </View>
          </View>

          {/* NAME */}
          <Text style={styles.name}>
            {data?.name || "Service Provider"}
          </Text>

          {/* LOCATION + TAG */}
          <View style={styles.rowBetween}>
            <Text style={styles.location}>
              📍 {data?.location || "Nearby"}
            </Text>

            <View style={styles.tag}>
              <Text style={styles.tagText}>
                🏠 {data?.tag || "Home-visit"}
              </Text>
            </View>
          </View>

          {/* PRICE + ARROW */}
          <View style={styles.rowBetween}>
            <View>
              <Text style={styles.priceLabel}>
                Price starts from
              </Text>
              <Text style={styles.price}>
                ₹{data?.price || "0"}
              </Text>
            </View>

            <View style={styles.arrowBtn}>
              <Text style={{ color: "#fff" }}>→</Text>
            </View>
          </View>
        </View>
      </BlurView>
    </TouchableOpacity>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  card: {
    width: "100%",
    height: 300,
    borderRadius: 22,
    overflow: "hidden",
    marginVertical: 10,
  },

  image: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
  },

  categoryBox: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "rgba(255,255,255,0.3)",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },

  categoryText: {
    color: "#fff",
    fontSize: 10,
  },

  heartBtn: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },

  profile: {
    position: "absolute",
    bottom: 140,
    left: 15,
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: "#fff",
  },

  glass: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 150,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: "hidden",
    padding: 12,
  },

  content: {
    flex: 1,
    justifyContent: "space-between",
  },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    maxWidth: 200,
  },

  ratingBox: {
    backgroundColor: "#fff",
    paddingHorizontal: 6,
    borderRadius: 6,
  },

  rating: {
    fontSize: 10,
    color: "#000",
  },

  name: {
    color: "#ddd",
    fontSize: 12,
  },

  location: {
    color: "#fff",
    fontSize: 11,
  },

  tag: {
    backgroundColor: "#fff",
    paddingHorizontal: 8,
    borderRadius: 20,
  },

  tagText: {
    fontSize: 10,
    color: "#000",
  },

  priceLabel: {
    color: "#ccc",
    fontSize: 10,
  },

  price: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },

  arrowBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
});