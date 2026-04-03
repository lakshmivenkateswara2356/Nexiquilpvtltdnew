import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

type Props = {
  active: string;
  setActive: (value: string) => void;
};

export default function ToggleTabs({ active, setActive }: Props) {
  return (
    <View style={styles.wrapper}>
      
      {/* Subscription */}
      <TouchableOpacity
        onPress={() => setActive("subscription")}
        style={[
          styles.tab,
          active === "subscription" && styles.active,
        ]}
      >
        <Text
          style={
            active === "subscription"
              ? styles.activeText
              : styles.text
          }
        >
          Subscription Meals
        </Text>
      </TouchableOpacity>

      {/* Instant */}
      <TouchableOpacity
        onPress={() => setActive("instant")}
        style={[
          styles.tab,
          active === "instant" && styles.active,
        ]}
      >
        <Text
          style={
            active === "instant"
              ? styles.activeText
              : styles.text
          }
        >
          Instant Order
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    backgroundColor: "#eee",
    borderRadius: 40,
    margin: 20,
  },

  tab: {
    flex: 1,
    padding: 14,
    alignItems: "center",
  },

  active: {
    backgroundColor: "#D60000",
    borderRadius: 40,
  },

  text: {
    color: "#666",
    fontFamily:"montserrat-regular",
    fontSize:12,
  },

  activeText: {
    color: "white",
    fontFamily:"montserrat-semibold",
    fontSize:12,
  },
});