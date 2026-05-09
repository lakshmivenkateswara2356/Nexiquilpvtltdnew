import { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width, height } = Dimensions.get("window");

const slides = [
  {
    image: require("../../assets/images/appiontmenthome.png"),
    redTitle: "APPOINTMENT'S.",
    title1: "TIME SAVER",
    title2: "EASY & FAST",
    desc: "Discover Quick Appointments Services And Gig Workers Near You.",
  },
  {
    image: require("../../assets/images/appiontmenthome.png"),
    redTitle: "BOOK FAST.",
    title1: "NO WAITING",
    title2: "ANYTIME",
    desc: "Book Trusted Professionals Instantly in few clicks.",
  },
  {
    image: require("../../assets/images/appiontmenthome.png"),
    redTitle: "SMART BOOKING.",
    title1: "SAVE TIME",
    title2: "LIVE EASY",
    desc: "Experience Seamless Appointment Scheduling.",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const slide = slides[current];

  return (
    <View style={styles.container}>
      
      {/* Background Image */}
      <ImageBackground
        source={slide.image}
        style={styles.image}
      >
        {/* Overlay */}
        <View style={styles.overlay} />

        {/* Bottom Card */}
        <View style={styles.content}>
          <View style={styles.card}>

            {/* Titles */}
            <Text style={styles.redTitle}>{slide.redTitle}</Text>
            <Text style={styles.title}>{slide.title1}</Text>
            <Text style={styles.title}>{slide.title2}</Text>

            {/* Description */}
            <Text style={styles.desc}>{slide.desc}</Text>

            {/* Button */}
            <TouchableOpacity style={styles.button}>
              <Text style={styles.buttonText}>Explore Now</Text>
              <Ionicons name="arrow-forward" size={16} />
            </TouchableOpacity>

          </View>
        </View>

        {/* Dots */}
        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                current === i && styles.activeDot,
              ]}
            />
          ))}
        </View>

      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: height,
    width: width,
  },

  image: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundSize: "cover",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
  },

  content: {
    padding: 16,
    paddingBottom: 40,
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 20,
    padding: 16,
  },

  redTitle: {
    color: "#8e0002",
    fontFamily: "montserrat-bold",
    fontSize: 22,
  },

  title: {
    color: "#fff",
   fontFamily: "montserrat-bold",
    fontSize: 22,
  },

  desc: {
    color: "rgba(255,255,255,0.8)",
    marginTop: 10,
    fontSize: 13,
    fontFamily: "montserrat-bold",
    lineHeight: 18,
  },

  button: {
    marginTop: 15,
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: 150,
  },

  buttonText: {
    fontSize: 13,
    fontWeight: "600",
  },

  dots: {
    position: "absolute",
    bottom: 15,
    flexDirection: "row",
    alignSelf: "center",
  },

  dot: {
    width: 8,
    height: 3,
    backgroundColor: "rgba(255,255,255,0.4)",
    marginHorizontal: 3,
    borderRadius: 2,
  },

  activeDot: {
    width: 20,
    backgroundColor: "#fff",
  },
});