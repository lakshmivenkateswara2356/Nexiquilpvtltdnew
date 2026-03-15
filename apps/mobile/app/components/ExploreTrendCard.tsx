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

type Props = {
  image: ImageSourcePropType | string;
  title: string;
  subtitle?: string;
  link: string;
};

export default function ExploreTrendCard({
  image,
  title,
  subtitle,
  link,
}: Props) {
  const router = useRouter();

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.wrapper}
      onPress={() => router.push(link)}
    >
      <ImageBackground
        source={typeof image === "string" ? { uri: image } : image}
        style={styles.card}
        imageStyle={styles.image}
      >
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.7)"]}
          style={styles.overlay}
        >
          <View style={styles.bottomRow}>
            <View style={styles.textSection}>
              <Text style={styles.title}>{title}</Text>

              <View style={styles.subtitleRow}>
                <View style={styles.divider} />
                <Text style={styles.subtitle}>
                  {subtitle ??
                    "Eat Smart — Subscribe Or Order Fresh In Minutes"}
                </Text>
              </View>
            </View>

            <View style={styles.arrowButton}>
              <Ionicons name="arrow-forward" size={18} color="#000" />
            </View>
          </View>
        </LinearGradient>
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 20,
    marginBottom: 20,
  },

  card: {
    height: 280,
    borderRadius: 24,
    overflow: "hidden",
    padding: 20,
    justifyContent: "flex-end",
  },

  image: {
    borderRadius: 24,
  },

  overlay: {
    padding: 20,
  },

  bottomRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },

  textSection: {
    flex: 1,
    paddingRight: 12,
  },

  title: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 24,
  },

  subtitleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  divider: {
    width: 2,
    height: 16,
    backgroundColor: "rgba(255,255,255,0.8)",
    marginRight: 8,
  },

  subtitle: {
    color: "#eee",
    fontSize: 13,
    flex: 1,
  },

  arrowButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
});