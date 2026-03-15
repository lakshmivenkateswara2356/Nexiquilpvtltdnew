import React, { useEffect, useState, useRef } from "react";
import { View, Text, StyleSheet, Dimensions, Animated } from "react-native";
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

  // Animate the border fill
  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: progress,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes.toString().padStart(2,"0")}:${seconds.toString().padStart(2,"0")}`;

  // Calculate animated lengths for 3 sides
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
      <BlurView intensity={35} tint="light" style={styles.container}>
        
        {/* Left vertical */}
        <Animated.View style={[styles.leftBorder, { height: animatedHeight }]} />
        {/* Top horizontal */}
        <Animated.View style={[styles.topBorder, { width: animatedTop }]} />
        {/* Bottom horizontal */}
        <Animated.View style={[styles.bottomBorder, { width: animatedBottom }]} />

        <Text style={styles.label}>Arriving</Text>
        <Text style={styles.time}>{formattedTime}</Text>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    right: 0,
    top: height * 0.45,
    zIndex: 999
  },
  container: {
    width: 90,
    height: 120,
    borderTopLeftRadius: 22,
    borderBottomLeftRadius: 22,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)"
  },
  label: {
    fontSize: 11,
    color: "#fff"
  },
  time: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFA726"
  },
  leftBorder: {
    position: "absolute",
    left: 0,
    bottom: 0,
    width: 4,
    backgroundColor: "#FFA726"
  },
  topBorder: {
    position: "absolute",
    top: 0,
    left: 0,
    height: 4,
    backgroundColor: "#FFA726"
  },
  bottomBorder: {
    position: "absolute",
    bottom: 0,
    right: 0,
    height: 4,
    backgroundColor: "#FFA726"
  }
});