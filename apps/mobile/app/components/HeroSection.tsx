import { View, Text, StyleSheet, ImageBackground, TouchableOpacity, Dimensions } from "react-native";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import Header from "./Header";
import Compimg from "@/assets/images/coloryhivimgs/homehero.png";
import LifestyleTabs from "./LifestyleTabs";

const { height } = Dimensions.get("window");

export default function HeroSection() {
  return (
    <ImageBackground
      source={Compimg}
      style={styles.hero}
      resizeMode="cover"
    >

      {/* Header */}
      <View style={styles.headerWrapper}>
        <Header />
      </View>

      {/* Hero Content */}
      <View style={styles.content}>

        <BlurView intensity={0} tint="light" style={styles.glass}>

          {/* Glossy Shine Layer */}
          <LinearGradient
            colors={[
              "rgba(255,255,255,0.25)",
              "rgba(255,255,255,0.12)",
              "rgba(255,255,255,0.05)",
              "transparent"
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.shine}
          />

         <Text style={styles.title}>
  FUEL YOUR BODY WITH{" "}
  <Text style={styles.highlight}>SMART</Text>,{" "}
  <Text style={styles.highlight}>DELICIOUS</Text> CHOICES
</Text>

<Text style={styles.subtitle}>
  Discover{" "}
  <Text style={styles.highlight}>nutritious meal plans</Text> and{" "}
  <Text style={styles.highlight}>quick bites</Text> designed to fit your lifestyle, powered by Calor’ye Hive.
</Text>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.btnText}>Explore Now</Text>
            <Text style={styles.arrows}>→</Text>
          </TouchableOpacity>

        </BlurView>

      </View>

    </ImageBackground>
  );
}

const styles = StyleSheet.create({

  hero: {
    height:680,
   
  },

  headerWrapper: {
    position: "absolute",
    top: 50,
    left: 0,
    right: 0,
    zIndex: 10
  },


  arrows:{
    width: 25,
    
  },

  highlight: {
  color: "#FEB14C",
  fontFamily: "montserrat-bold", // keep bold or regular depending on design
},

  content: {
    flex: 1,
    justifyContent: "flex-end"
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

  shine: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 26
  },

  title: {
    fontSize: 22,
    fontFamily: "montserrat-bold",

    color: "#fff",
    lineHeight: 27,
  },

  subtitle: {
    marginTop: 10,
    color: "#e6e6e6",
    fontFamily: "montserrat-regular",
    fontSize:12,
    fontWeight:"ultralight",
  },

  button: {
    marginTop: 18,
    backgroundColor: "#fff",
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: "center",
    display: "flex",
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
   
  },

  btnText: {
     fontFamily: "montserrat-regular",
     color: "#656565",
     fontSize: 12,
  }

});