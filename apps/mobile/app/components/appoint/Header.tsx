import React from "react";
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import {
  Bell,
  Heart,
  User,
  Info,
  Share2,
} from "lucide-react-native";

type Props = {
  cover: string;
  notificationsOn?: boolean;
  isFavorite?: boolean;
  toggleNotifications?: () => void;
  toggleFavorite?: () => void;
  handleAccount?: () => void;
  handleInfo?: () => void;
  handleShare?: () => void;
};

export default function Header({
  cover,
  notificationsOn = false,
  isFavorite = false,
  toggleNotifications,
  toggleFavorite,
  handleAccount,
  handleInfo,
  handleShare,
}: Props) {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: cover }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.overlay} />

      {/* Top Right Action Buttons */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity
          onPress={toggleNotifications}
          style={styles.iconButton}
        >
          <Bell
            size={18}
            color={
              notificationsOn
                ? "#22c55e"
                : "#000"
            }
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={toggleFavorite}
          style={styles.iconButton}
        >
          <Heart
            size={18}
            color={
              isFavorite
                ? "#ef4444"
                : "#000"
            }
            fill={
              isFavorite
                ? "#ef4444"
                : "transparent"
            }
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleAccount}
          style={styles.iconButton}
        >
          <User size={18} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleInfo}
          style={styles.iconButton}
        >
          <Info size={18} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleShare}
          style={styles.iconButton}
        >
          <Share2 size={18} color="#000" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 290,
    width: "100%",
    position: "relative",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.35)",
  },

  actionsContainer: {
    position: "absolute",
    top: 40, // adjust for safe area if needed
    right: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    zIndex: 100,
  },

  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.9)",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },
});