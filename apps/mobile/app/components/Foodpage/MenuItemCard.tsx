import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInUp } from "react-native-reanimated";

export default function MenuItemCard({ item }: any) {
  if (!item) return null;

  return (
    <Animated.View entering={FadeInUp.duration(500)} style={styles.container}>
      
      <TouchableOpacity activeOpacity={0.85} style={styles.card}>
        
        {/* 🔥 Image */}
        <Image source={{ uri: item.image }} style={styles.image} />

        {/* 🔥 Overlay Gradient */}
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.6)"]}
          style={styles.overlay}
        />

        {/* 🔥 Content */}
        <View style={styles.content}>
          <Text style={styles.name} numberOfLines={1}>
            {item.name}
          </Text>

          <View style={styles.row}>
            <Text style={styles.price}>₹{item.price}</Text>

            {/* Add Button */}
            <TouchableOpacity style={styles.addBtn}>
              <Ionicons name="add" size={18} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

      </TouchableOpacity>

    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginLeft: 16,
  },

  card: {
    width: 150,
    height: 190,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#fff",

    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },

  image: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
  },

  content: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 12,
  },

  name: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 6,
  },

  price: {
    color: "#fff",
    fontWeight: "700",
  },

  addBtn: {
    backgroundColor: "#F4A641",
    padding: 6,
    borderRadius: 20,
  },
});