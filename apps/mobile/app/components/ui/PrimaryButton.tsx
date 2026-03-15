import { Pressable, Text, StyleSheet, View } from "react-native";


type Props = {
  title: string;
  onPress: () => void;
};

export default function PrimaryButton({ title, onPress }: Props) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <View style={styles.row}>
        <Text style={styles.text}>{title}</Text>
        <Text style={styles.arrow}>→</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#fff",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 20,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },

  text: {
    fontSize: 14,
     fontFamily: "montserrat-regular",
    color: "#4f4f4f",
  },

  arrow: {
    fontSize: 16,
    fontFamily: "montserrat-regular", // Regular Montserrat
    color: "#000",
  },
});