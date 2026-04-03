import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import Animated, { FadeInUp } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import Foodplat from "../../assets/images/coloryhivimgs/Foodsection/pngplate.png";

export default function SubscriptionCard({ plan }: any) {
  if (!plan) return null;

  return (
    <Animated.View entering={FadeInUp.duration(700)} style={styles.wrapper}>
      
      {/* 🔥 Plate */}
      <Image source={Foodplat} style={styles.plate} />

      {/* 🔥 Card */}
      <LinearGradient
        colors={["#F5A742", "#8C5316"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >

        {/* 🔥 Curve Cut */}
        <View style={styles.curve} />

        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.title}>{plan.title}</Text>

          {plan.description?.map((item: string, i: number) => (
            <Text key={i} style={styles.item}>
              • {item}
            </Text>
          ))}

          <Text style={styles.price}>₹{plan.price} / month</Text>
          <Text style={styles.subText}>(Perfect for New Users)</Text>

          {/* Button */}
          <TouchableOpacity activeOpacity={0.85} style={styles.btnWrapper}>
            <BlurView intensity={3} tint="light" style={styles.btn}>
              
              {/* Shine */}
              <LinearGradient
                colors={[
                  "rgba(255,255,255,0.6)",
                  "rgba(255,255,255,0.05)",
                ]}
                style={styles.btnShine}
              />

              <Text style={styles.btnText}>Subscribe Now</Text>
              <Ionicons name="arrow-forward" size={18} color="#fff" />

            </BlurView>
          </TouchableOpacity>
        </View>

      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 120,
    marginBottom: 10,
    marginHorizontal: 20,
  },

  card: {
    borderRadius: 30,
    paddingTop: 110,
    paddingBottom: 24,
    paddingHorizontal: 20,
    overflow: "hidden",
  },

  /* 🔥 REAL CURVE CUT */
  curve: {
    position: "absolute",
    top: -94,
    alignSelf: "center",
    width: 240,
    height: 210,
    borderRadius: 270,
    backgroundColor: "#F2F2F2", // match screen bg
  },

  /* 🔥 Plate */
  plate: {
    position: "absolute",
    top: -98,
    alignSelf: "center",
    width: 220,
    height: 220,
    borderRadius: 100,
    zIndex: 10,

    
  },

  content: {
    marginTop: 10,
  
  },

  title: {
    fontSize: 22,
  fontFamily:"montserrat-semibold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 12,
  },

  item: {
    color: "#fff",
    fontSize: 13,
    marginTop: 6,
    lineHeight: 18,
    fontFamily:"montserrat-regular",
  },

  price: {
    fontSize: 22,
    fontWeight: "800",
    color: "#fff",
    textAlign: "center",
    fontFamily:"montserrat-regular",
    marginTop: 18,
  },

  subText: {
    textAlign: "center",
    color: "#fff",
    opacity: 0.8,
    fontFamily:"montserrat-bold",
    fontSize: 12,
    marginTop: 4,
  },

  /* 🔥 Button */
  btnWrapper: {
    marginTop: 22,
    alignItems: "center",
  },

  btn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,

    paddingVertical: 12,
    paddingHorizontal: 28,

    borderRadius: 30,
    overflow: "hidden",

    backgroundColor: "rgba(255,255,255,0.15)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
  },

  btnText: {
    color: "#fff",
    fontFamily:"montserrat-semibold",
    fontSize: 13,
  },

  btnShine: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
   
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
});