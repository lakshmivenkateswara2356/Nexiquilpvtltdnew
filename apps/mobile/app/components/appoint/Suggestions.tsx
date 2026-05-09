import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import Icon from "react-native-vector-icons/Feather";

const services = [
  {
    id: 1,
    title: "Beautician",
    name: "K. Snehitha",
    category: "HAIRCUTS & SHAVES",
    location: "Banjara Hills, Hyderabad",
    price: "₹500",
    rating: 4.7,
    tag: "Home-visit",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 2,
    title: "Beautician",
    name: "K. Snehitha",
    category: "HAIRCUTS & SHAVES",
    location: "Banjara Hills, Hyderabad",
    price: "₹500",
    rating: 4.7,
    tag: "Home-visit",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
];

function ServiceCard({ item }: any) {
  return (
    <View style={styles.card}>
      {/* Image */}
      <Image source={{ uri: item.image }} style={styles.image} />

      {/* Overlay */}
      <View style={styles.overlay} />

      {/* Top */}
      <View style={styles.topRow}>
        <Text style={styles.category}>{item.category}</Text>

        <TouchableOpacity style={styles.heartBtn}>
          <Icon name="heart" size={16} color="black" />
        </TouchableOpacity>
      </View>

      {/* Bottom */}
      <View style={styles.bottom}>
        <View style={styles.row}>
          <Image source={{ uri: item.avatar }} style={styles.avatar} />

          <View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.name}>{item.name}</Text>
          </View>

          <Text style={styles.rating}>⭐ {item.rating}</Text>
        </View>

        <Text style={styles.location}>📍 {item.location}</Text>

        <View style={styles.priceRow}>
          <View>
            <Text style={styles.priceLabel}>Price starts from</Text>
            <Text style={styles.price}>{item.price}</Text>
          </View>

          <View style={styles.tagRow}>
            <Text style={styles.tag}>{item.tag}</Text>

            <TouchableOpacity style={styles.arrowBtn}>
              <Text>→</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

export default function YouMayAlsoLike({ data = services }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>You Might Also Like</Text>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <ServiceCard item={item} />}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  header: { fontSize: 18, fontWeight: "600", marginBottom: 10 },

  card: {
    width: 250,
    borderRadius: 20,
    overflow: "hidden",
    marginRight: 12,
  },

  image: { width: "100%", height: 200 },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
  },

  topRow: {
    position: "absolute",
    top: 10,
    left: 10,
    right: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  category: {
    fontSize: 10,
    color: "#fff",
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 4,
    borderRadius: 10,
  },

  heartBtn: {
    backgroundColor: "#fff",
    padding: 6,
    borderRadius: 20,
  },

  bottom: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 10,
  },

  row: { flexDirection: "row", alignItems: "center" },
  avatar: { width: 30, height: 30, borderRadius: 15, marginRight: 8 },

  title: { color: "#fff", fontWeight: "600" },
  name: { color: "#ddd", fontSize: 10 },

  rating: {
    marginLeft: "auto",
    backgroundColor: "#fff",
    paddingHorizontal: 6,
    borderRadius: 6,
  },

  location: { color: "#ddd", fontSize: 10, marginTop: 5 },

  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },

  priceLabel: { color: "#ccc", fontSize: 10 },
  price: { color: "#fff", fontSize: 18, fontWeight: "bold" },

  tagRow: { alignItems: "center" },
  tag: {
    color: "#fff",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 6,
    borderRadius: 10,
    fontSize: 10,
  },

  arrowBtn: {
    marginTop: 5,
    backgroundColor: "#fff",
    padding: 5,
    borderRadius: 20,
  },
});