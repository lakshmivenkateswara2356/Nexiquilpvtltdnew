import React from "react";
import { View, Image, StyleSheet } from "react-native";

export default function Header({ cover }: any) {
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
    height: 380,
    width: "100%",
    position: "relative",
  },
  image: {
    height: "100%",
    width: "100%",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
});