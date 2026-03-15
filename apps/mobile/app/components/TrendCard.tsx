import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  ImageSourcePropType,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { BlurView } from "expo-blur";

type TrendCardProps = {
  image: ImageSourcePropType | string;
  title: string;
  subtitle?: string;
  buttonText?: string;
  link: string;
};

export default function TrendCard({
  image,
  title,
  subtitle,
  buttonText = "Start Your Meal Journey",
  link,
}: TrendCardProps) {
  const router = useRouter();

  return (
    <TouchableOpacity activeOpacity={0.9} onPress={() => router.push(link)}>
      <ImageBackground
        source={typeof image === "string" ? { uri: image } : image}
        style={styles.card}
        imageStyle={styles.image}
      >
        {/* Bottom Glass Panel */}
        <View style={styles.overlayWrapper}>
          <BlurView intensity={60} tint="dark" style={styles.glass}>
            <LinearGradient
              colors={[
                "rgba(255,255,255,0.25)",
                "rgba(255,255,255,0.08)",
                "transparent",
              ]}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={styles.shine}
            />

            <Text style={styles.title}>{title}</Text>

            {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}

            {/* Button */}
            <View style={styles.button}>
              <Text style={styles.buttonText}>{buttonText}</Text>

              <View style={styles.arrowCircle}>
                <Ionicons name="arrow-forward" size={14} color="#000" />
              </View>
            </View>
          </BlurView>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 260,
    marginHorizontal:6,
    marginBottom: 24,
    borderRadius: 12,
    overflow: "hidden",
    justifyContent: "flex-end",

    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    
  },

  image: {
    borderRadius: 22,
  },

  overlayWrapper: {
    padding: 8,
    paddingBottom:-12,
  },

  glass: {
    borderRadius: 18,
    padding: 9,
    backgroundColor: "rgba(20,20,20,0.35)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
    overflow: "hidden",
  },

  shine: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "70%",
  },

  title: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "montserrat-bold",
    marginBottom: 6,
  },

  subtitle: {
    color: "#e0e0e0",
    fontSize: 12,
    fontFamily: "montserrat-regular",
    marginBottom: 12,
  },

  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 30,
  },

  buttonText: {
    fontSize: 12,
    fontFamily: "montserrat-regular",
    color: "#000",
  },

  arrowCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#F1F1F1",
    alignItems: "center",
    justifyContent: "center",
  },
});