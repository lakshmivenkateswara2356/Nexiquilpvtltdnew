import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function InstantHeader() {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>Explore Categories</Text>
        <Text style={styles.location}>New Delhi, India</Text>
      </View>

      <TouchableOpacity style={styles.sort}>
        <Text style={styles.sortText}>Sort by</Text>
        <Ionicons name="chevron-down" size={16} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },

  title: {
    fontSize:15,
    fontFamily:"montserrat-semibold",
  },

  location: {
    color: "#777",
    fontFamily:"montserrat-regular",
    fontSize: 12
  },

  sort: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5
  },

  sortText: {
    fontSize: 14,
    fontFamily:"montserrat-regular",
  }
});