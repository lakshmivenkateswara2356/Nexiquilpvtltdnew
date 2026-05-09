import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
} from "react-native";

const { width } = Dimensions.get("window");

export default function ExploreServicesHeader() {
  const isTablet = width >= 768; // mimic md breakpoint

  return (
    <View style={styles.container}>
      
      {/* 🔵 LEFT LINE + DOT */}
      <View style={styles.leftLineContainer}>
        <View style={styles.verticalLine} />
        <View style={styles.dot} />
      </View>

      {/* 🔥 MAIN CONTENT */}
      <View
        style={[
          styles.content,
          isTablet && styles.rowLayout
        ]}
      >
        {/* ✅ TITLE */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>
          Explore our {"\n"} Popular services
          </Text>
        </View>

        {/* ✅ DIVIDER (only tablet/large screen) */}
        {isTablet && <View style={styles.divider} />}

        {/* ✅ DESCRIPTION */}
        <View style={styles.descContainer}>
          <Text style={styles.desc}>
            CALOR’YE HIVE is a unified lifestyle platform combining{" "}
            <Text style={styles.highlight}>
              NUTRITION, STYLE, and EXPERIENCES.
            </Text>
          </Text>
        </View>
      </View>
    </View>
  );
}

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingVertical: 20,
    backgroundColor:"white",
    paddingHorizontal: 16,
  },

  /* LEFT LINE */
  leftLineContainer: {
    position: "absolute",
    left: 10,
    top: 0,
    alignItems: "center",
  },

  verticalLine: {
    width: 2,
    height: 140,
    backgroundColor: "#2A88BF",
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#2A88BF",
  },

  /* MAIN CONTENT */
  content: {
    alignItems: "center",
  },

  rowLayout: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  /* TITLE */
  titleContainer: {
    paddingLeft: 20,
  },

  title: {
    fontSize: 26,
    
    fontFamily: "montserrat-bold",
    color: "#4A4A4A",
    textAlign: "center",
  },

  /* DIVIDER */
  divider: {
    width: 2,
    height: 70,
    backgroundColor: "#ccc",
    marginHorizontal: 20,
  },

  /* DESCRIPTION */
  descContainer: {
    maxWidth: 400,
    marginTop: 10,
  },

  desc: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    lineHeight: 20,
  },

  highlight: {
    color: "#2A88BF",
    fontWeight: "600",
  },
});