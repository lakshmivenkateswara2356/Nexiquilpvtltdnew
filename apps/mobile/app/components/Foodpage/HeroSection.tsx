import { View, Text, StyleSheet, ImageBackground } from "react-native";
import { BlurView } from "expo-blur";
import Animated, {
  FadeInDown,
  FadeIn,
} from "react-native-reanimated";
import Foodhero from "../../assets/images/coloryhivimgs/Foodsection/foodheropng.png";

import Header from "../Header"; // ✅ adjust path if needed

export default function HeroSection() {
  return (
    <ImageBackground
      source={Foodhero}
      style={styles.container}
    >
      {/* ✅ NEW HEADER */}
      <Animated.View entering={FadeIn.duration(800)}>
        <Header
          user={{ name: "Avinash" }} // later replace with API
          onSearch={() => console.log("Search")}
          onCart={() => console.log("Cart")}
          onProfile={() => console.log("Profile")}
        />
      </Animated.View>

      {/* ✅ GLASS CARD */}
      <Animated.View
        entering={FadeInDown.duration(900)}
        style={styles.glassWrapper}
      >
        <BlurView intensity={264} tint="light" style={styles.glass}>
          <Text style={styles.title}>
            HEALTHY <Text style={styles.orange}>GOAL-</Text>
          </Text>

          <Text style={styles.title}> 
            <Text style={styles.orange}>BASED MEALS</Text>
          </Text>
          <Text style={styles.title}>DELIVERED DAILY</Text>

          <Text style={styles.desc}>
            Fresh bowls curated by expert chefs tailored to your calorie
            and nutrition needs.
          </Text>
          
        </BlurView>
      </Animated.View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    height:680,
    paddingTop: 50, // ✅ adjust for header spacing
    paddingHorizontal: 0,
    justifyContent: "space-between",
  },

  glassWrapper: {
    marginBottom: 30,
  },

  glass: {
  margin: 20,
    padding: 22,
    borderRadius: 26,
    overflow: "hidden",

    backgroundColor: "rgba(255,255,255,0.08)",

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",

    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
  },

  title: {
    fontSize: 26,
    fontFamily:"montserrat-bold",
    color: "white",
  },

  orange: {
    color: "#F7A23A",
  },

  desc: {
    color: "white",
    marginTop: 10,
    fontSize: 13,
    fontFamily:"montserrat-regular",
  },
});