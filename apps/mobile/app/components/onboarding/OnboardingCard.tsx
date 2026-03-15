import {
  Text,
  StyleSheet,
  ImageBackground,
  Animated,
  Dimensions,
  View,
} from "react-native";
import { useEffect, useRef } from "react";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import PrimaryButton from "../ui/PrimaryButton";

const { width } = Dimensions.get("window");

type Props = {
  image: any;
  title: string;
  description: string;
  onPress: () => void;
};

export default function OnboardingCard({
  image,
  title,
  description,
  onPress,
}: Props) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(80)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),

      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),

      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <ImageBackground source={image} style={styles.container} resizeMode="cover">
      
      {/* Dark gradient fade from image */}
      <LinearGradient
        colors={[
          "transparent",
          "rgba(0,0,0,0.25)",
          "rgba(0,0,0,0.65)"
        ]}
        style={StyleSheet.absoluteFill}
      />

      

      <Animated.View
        style={[
          styles.cardWrapper,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
          },
        ]}
      >
        <BlurView intensity={30} tint="dark" style={styles.blurCard}>
          
          {/* Gloss highlight */}
          <LinearGradient
            colors={[
              "rgba(255, 255, 255, 0.18)",
              "rgba(255,255,255,0.15)",
              
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.glossLayer}
          />

          {/* Content gradient */}
          <LinearGradient
            colors={[
              "rgba(0,0,0,0.1)",
              "rgba(0, 0, 0, 0.23)"
            ]}
            style={styles.gradient}
          >
            <Text style={styles.title}>{title}</Text>

            <Text style={styles.description}>{description}</Text>

            <PrimaryButton title="Get Started" onPress={onPress} />
          </LinearGradient>
        </BlurView>
      </Animated.View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    width: width,
    height: "100%",
    justifyContent: "flex-end",
  },

  cardWrapper: {
    width: width,
    paddingBottom: 40,
  },

  blurCard: {
    width: "100%",
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    overflow: "hidden",

    backgroundColor: "rgba(255,255,255,0.15)",

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",

    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 30,
  },

  glossLayer: {
    ...StyleSheet.absoluteFillObject,
  },

  gradient: {
    paddingVertical: 32,
    paddingHorizontal: 24,
  },

  title: {
    fontSize: 28,
    fontFamily: "montserrat-bold",
    color: "#fff",
    
    marginBottom: 10,
  },

  description: {
    fontSize: 15,
    color: "#dddddd",
    marginBottom: 33,
    lineHeight: 18,
    fontFamily: "montserrat-regular",
    marginTop: 7,
  },
});