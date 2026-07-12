import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Animated,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function EventsHero() {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [translateY] = useState(new Animated.Value(40));

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      
      {/* BACKGROUND IMAGE */}
      <ImageBackground
        source={require("../../assets/images/coloryhivimgs/buzlive.png")}
        style={styles.bg}
        resizeMode="cover"
      >
        
        {/* DARK GRADIENT */}
        <LinearGradient
          colors={["rgba(0,0,0,0.8)", "rgba(0,0,0,0.4)", "transparent"]}
          style={styles.overlay}
        />

        {/* CONTENT */}
        <View style={styles.content}>
          <Animated.View
            style={[
              styles.card,
              {
                opacity: fadeAnim,
                transform: [{ translateY }],
              },
            ]}
          >

            {/* TITLE */}
            <Text style={styles.title}>
              Live The Buzz.{"\n"}Join The Hive
            </Text>

            {/* DESCRIPTION */}
            <Text style={styles.desc}>
              Stay in the loop with the latest events,
              launches, and live experiences around you.
            </Text>

            {/* BUTTON */}
            <TouchableOpacity style={styles.button}>
              <Text style={styles.btnText}>
                Find Events Near You
              </Text>

              <Ionicons name="arrow-forward" size={16} color="#000" />
            </TouchableOpacity>

          </Animated.View>
        </View>

      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 450,
    width: "100%",
    marginBottom:90,
   
  },

  bg: {
    flex: 1,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
  },

  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  card: {
    maxWidth: 350,
    padding: 20,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.4)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },

  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "600",
    lineHeight: 34,
  },

  desc: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
    marginTop: 10,
  },

  button: {
    marginTop: 20,
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  btnText: {
    color: "#000",
    fontSize: 14,
    fontWeight: "500",
  },
});