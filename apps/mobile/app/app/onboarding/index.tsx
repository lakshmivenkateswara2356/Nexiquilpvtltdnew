import { useEffect, useRef, useState } from "react";
import { View, Animated, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import OnboardingCard from "@/components/onboarding/OnboardingCard";
import { onboardingData } from "@/constants/onboardingData";

export default function OnboardingScreen() {
  const router = useRouter();

  // Page indices
  const [currentPage, setCurrentPage] = useState(0);
  const nextPage = (currentPage + 1) % onboardingData.length;

  // Animated values for crossfade
  const fadeCurrent = useRef(new Animated.Value(1)).current;
  const fadeNext = useRef(new Animated.Value(0)).current;

  // Handle crossfade animation
  const startAnimation = () => {
    // Reset next opacity
    fadeNext.setValue(0);

    Animated.parallel([
      Animated.timing(fadeCurrent, {
        toValue: 0,
        duration: 2000,
        useNativeDriver: true,
      }),
      Animated.timing(fadeNext, {
        toValue: 1,
        duration: 2200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Swap pages after animation completes
      setCurrentPage(nextPage);

      // Reset opacities for next cycle
      fadeCurrent.setValue(1);
      fadeNext.setValue(0);
    });
  };

  // Start automatic transition every 3.5s
  useEffect(() => {
    if (!onboardingData.length) return;

    const interval = setInterval(startAnimation, 2500);
    return () => clearInterval(interval);
  }, [currentPage]);

  // Handle empty data
  if (!onboardingData.length) return null;

  return (
    <View style={styles.container}>
      {/* Current screen */}
      <Animated.View style={[styles.absolute, { opacity: fadeCurrent }]}>
        <OnboardingCard
          image={onboardingData[currentPage].image}
          title={onboardingData[currentPage].title}
          description={onboardingData[currentPage].description}
          onPress={() => router.replace("/auth/login")}
        />
      </Animated.View>

      {/* Next screen */}
      <Animated.View style={[styles.absolute, { opacity: fadeNext }]}>
        <OnboardingCard
          image={onboardingData[nextPage].image}
          title={onboardingData[nextPage].title}
          description={onboardingData[nextPage].description}
          onPress={() => router.replace("/auth/login")}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 2,
  },
  absolute: {
    ...StyleSheet.absoluteFillObject,
  },
});