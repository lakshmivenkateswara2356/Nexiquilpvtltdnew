import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
  Image,
} from "react-native";
import { BlurView } from "expo-blur";

const { height } = Dimensions.get("window");

interface Props {
  etaMinutes?: number;
}

export default function DeliveryTracker({ etaMinutes = 5 }: Props) {
  const total = etaMinutes * 60;
  const [timeLeft, setTimeLeft] = useState(total);

  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) return 0;
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const progress = (total - timeLeft) / total;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: progress,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const formattedTime = `${minutes
    .toString()
    .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

  const animatedHeight = progressAnim.interpolate({
    inputRange: [0, 0.33],
    outputRange: ["0%", "100%"],
    extrapolate: "clamp",
  });

  const animatedTop = progressAnim.interpolate({
    inputRange: [0.33, 0.66],
    outputRange: ["0%", "100%"],
    extrapolate: "clamp",
  });

  const animatedBottom = progressAnim.interpolate({
    inputRange: [0.66, 1],
    outputRange: ["0%", "100%"],
    extrapolate: "clamp",
  });

  return (
    <View style={styles.wrapper}>
      <View style={styles.borderContainer}>
        {/* Animated Borders */}
        <Animated.View style={[styles.leftBorder, { height: animatedHeight }]} />
        <Animated.View style={[styles.topBorder, { width: animatedTop }]} />
        <Animated.View style={[styles.bottomBorder, { width: animatedBottom }]} />

        {/* Glass Card */}
        <BlurView intensity={40} tint="light" style={styles.container}>
          <Image
            source={require("../assets/images/coloryhivimgs/deleveryboy.png")}
            style={styles.image}
          />

          <Text style={styles.label}>Arriving</Text>
          <Text style={styles.time}>{formattedTime}</Text>
        </BlurView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    right: 0,
    top: height * 0.45,
    zIndex: 999,
  },

  borderContainer: {
    borderTopLeftRadius: 24,
    borderBottomLeftRadius: 24,
  },

  container: {
    width: 95,
    height: 130,
    borderTopLeftRadius: 24,
    borderBottomLeftRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
    overflow: "hidden",
  },

  image: {
    width: 34,
    height: 34,
    resizeMode: "contain",
    marginBottom: 6,
  },

  label: {
    fontSize: 11,
    color: "#ffffff",
    opacity: 0.9,
  },

  time: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFA726",
  },

  leftBorder: {
    position: "absolute",
    left: -2,
    bottom: 0,
    width: 4,
    backgroundColor: "#FFA726",
    borderBottomLeftRadius: 24,
  },

  topBorder: {
    position: "absolute",
    top: -2,
    left: 0,
    height: 4,
    backgroundColor: "#FFA726",
    borderTopLeftRadius: 24,
  },

  bottomBorder: {
    position: "absolute",
    bottom: -2,
    right: 0,
    height: 4,
    backgroundColor: "#FFA726",
    borderBottomLeftRadius: 24,
  },
});