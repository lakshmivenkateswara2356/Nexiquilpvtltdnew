import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";

import { BlurView } from "expo-blur";

import {
  Heart,
  MapPin,
  ArrowRight,
  Home,
  Video,
  Laptop,
} from "lucide-react-native";

interface Props {
  data?: any;
  onPress?: () => void;
}

export default function ServiceCard({
  data,
  onPress,
}: Props) {
  const [fav, setFav] = useState(false);

  if (!data) return null;

  const getImageSource = (img: any) => {
    if (!img) {
      return require("../../assets/images/coloryhivimgs/appointments/electricard.png");
    }

    if (typeof img === "string") {
      return { uri: img };
    }

    return img;
  };

  const getProfileImage = () => {
    const id = data?.id || 1;

    return {
      uri: `https://randomuser.me/api/portraits/women/${(id + 10) % 50}.jpg`,
    };
  };

  let meetingTypes =
    data?.meetingTypes ||
    data?.meetingType ||
    [];

  if (typeof meetingTypes === "string") {
    meetingTypes = meetingTypes.split(",");
  }

  if (!meetingTypes.length) {
    meetingTypes = ["Home Visit"];
  }

  const getIcon = (type: string) => {
    const t = type.toLowerCase();

    if (t.includes("home")) {
      return <Home size={10} color="#000" />;
    }

    if (t.includes("video")) {
      return <Video size={10} color="#000" />;
    }

    if (
      t.includes("virtual") ||
      t.includes("online")
    ) {
      return <Laptop size={10} color="#000" />;
    }

    return <Home size={10} color="#000" />;
  };

  return (
    <TouchableOpacity
      activeOpacity={0.95}
      style={styles.card}
      onPress={onPress}
    >
      {/* IMAGE */}
      <Image
        source={getImageSource(data?.image)}
        style={styles.image}
      />

      {/* DARK OVERLAY */}
      <View style={styles.overlay} />

      {/* CATEGORY */}
      <View style={styles.categoryBadge}>
        <Text style={styles.categoryText}>
          {data?.category || "GENERAL"}
        </Text>
      </View>

      {/* HEART */}
      <TouchableOpacity
        style={styles.heartBtn}
        onPress={(e) => {
          e.stopPropagation();
          setFav(!fav);
        }}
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
            source={getProfileImage()}
            style={styles.profile}
          />

          <View style={styles.onlineDot} />
        </View>

        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>
            ⭐ {data?.rating || 4.5}
          </Text>
        </View>
      </View>

      {/* GLASS PANEL */}
      <BlurView
        intensity={50}
        tint="dark"
        style={styles.glass}
      >
        <View style={styles.contentRow}>
          <View style={styles.left}>
            <Text
              numberOfLines={1}
              style={styles.title}
            >
              {data?.title}
            </Text>

            <Text style={styles.name}>
              {data?.name || "Provider"}
            </Text>

            <View style={styles.locationRow}>
              <MapPin
                size={11}
                color="#7C0002"
              />

              <Text style={styles.location}>
                {data?.location || "Nearby"}
              </Text>
            </View>

            <Text style={styles.priceLabel}>
              Price starts from
            </Text>

            <Text style={styles.price}>
              ₹{data?.price || 0}
            </Text>
          </View>

          {/* TAGS */}
          <View style={styles.tagsContainer}>
            {meetingTypes.map(
              (
                type: string,
                index: number
              ) => (
                <View
                  key={index}
                  style={styles.tag}
                >
                  {getIcon(type)}

                  <Text style={styles.tagText}>
                    {type}
                  </Text>
                </View>
              )
            )}
          </View>
        </View>

        {/* ARROW */}
        <View style={styles.arrowBtn}>
          <ArrowRight
            size={12}
            color="#fff"
          />
        </View>
      </BlurView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 190,
    height: 240,
    borderRadius: 40,
    overflow: "hidden",
    
    
    marginVertical: 1,
  },

  image: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor:
      "rgba(0,0,0,0.55)",
  },

  categoryBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor:
      "rgba(255,255,255,0.35)",
    paddingHorizontal: 12,
    paddingVertical: 2,
    borderRadius: 20,
  },

  categoryText: {
    color: "#fff",
    fontSize: 8,
    fontWeight: "600",
  },

  heartBtn: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 30,
    height: 30,
    borderRadius: 20,
    backgroundColor:
      "rgba(255,255,255,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },

  profileRow: {
    position: "absolute",
    bottom: 120,
    left: 15,
    right: 15,
    
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  profile: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginTop:-5,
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
    marginTop:16,
  },

  ratingText: {
    color: "#000",
    fontSize: 7,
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
    fontSize: 12,
    marginTop:1,
    fontWeight: "700",
  },

  name: {
    color: "#ddd",
    fontSize: 10,
    marginTop: 2,
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 1,
   
  },

  location: {
    color: "#fff",
    fontSize: 7,
    width:100,
    marginLeft:4,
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
    marginTop: 1,
  },

  tag: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginBottom: 4,
    marginTop: 1,
  },

  tagText: {
    color: "#000",
    fontSize: 7,
    marginLeft: 4,
  },

  arrowBtn: {
    position: "absolute",
    right: 15,
    bottom: 15,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor:
      "rgba(255,255,255,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
});