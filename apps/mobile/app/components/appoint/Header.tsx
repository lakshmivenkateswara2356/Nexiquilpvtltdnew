import React from "react";
import {
  View,
  Image,
  StyleSheet,
} from "react-native";

export default function Header({
  cover,
}: any) {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: cover }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.overlay} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 220,
    width: "100%",
    position: "relative",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor:
      "rgba(0,0,0,0.35)",
  },
});