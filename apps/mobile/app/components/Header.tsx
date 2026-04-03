import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import * as Location from "expo-location";
import * as Linking from "expo-linking";
import { useEffect, useState } from "react";

export default function Header({
  user,
  onSearch,
  onCart,
  onProfile,
}: any) {

  const [location, setLocation] = useState("Fetching location...");

  // 📍 Get current location (works without backend)
  useEffect(() => {
    (async () => {
      try {
        let { status } = await Location.requestForegroundPermissionsAsync();

        if (status !== "granted") {
          setLocation("Permission denied");
          return;
        }

        let loc = await Location.getCurrentPositionAsync({});
        let address = await Location.reverseGeocodeAsync(loc.coords);

        if (address.length > 0) {
          const place = `${address[0].city || ""}, ${address[0].country || ""}`;
          setLocation(place);
        }
      } catch (err) {
        setLocation("Unable to fetch location");
      }
    })();
  }, []);

  // 📍 Open Maps on click
  const openMaps = async () => {
    let loc = await Location.getCurrentPositionAsync({});
    const url = `https://www.google.com/maps?q=${loc.coords.latitude},${loc.coords.longitude}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>

      {/* LEFT */}
      <View>
        <Text style={styles.hello}>Hello, {user?.name || "Guest"}</Text>

        {/* Location Clickable */}
        <TouchableOpacity onPress={openMaps} style={styles.locationRow}>
          <Ionicons name="location-outline" size={14} color="#fff" />
          <Text style={styles.locationText}>{location}</Text>
          <Ionicons name="chevron-down" size={14} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* RIGHT ICONS */}
      <View style={styles.icons}>

        <TouchableOpacity onPress={onSearch}>
          <BlurView intensity={20} tint="dark" style={styles.iconBtn}>
            <LinearGradient
              colors={["rgba(255,255,255,0.35)", "rgba(255,255,255,0.05)"]}
              style={styles.shine}
            />
            <Ionicons name="search" size={18} color="#fff" />
          </BlurView>
        </TouchableOpacity>

        <TouchableOpacity onPress={onCart}>
          <BlurView intensity={20} tint="dark" style={styles.iconBtn}>
            <LinearGradient
              colors={["rgba(255,255,255,0.35)", "rgba(255,255,255,0.05)"]}
              style={styles.shine}
            />
            <Ionicons name="cart-outline" size={18} color="#fff" />
          </BlurView>
        </TouchableOpacity>

        <TouchableOpacity onPress={onProfile}>
          <BlurView intensity={20} tint="dark" style={styles.iconBtn}>
            <LinearGradient
              colors={["rgba(255,255,255,0.35)", "rgba(255,255,255,0.05)"]}
              style={styles.shine}
            />
            <Feather name="user" size={18} color="#fff" />
          </BlurView>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 10,
  },

  hello: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "montserrat-bold",
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    gap: 4,
  },

  locationText: {
    color: "#fff",
    fontSize: 12,
    fontFamily: "montserrat-regular",
  },

  icons: {
    flexDirection: "row",
    gap: 12,
  },

  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
  },

  shine: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "55%",
    borderTopLeftRadius: 21,
    borderTopRightRadius: 21,
  },
});