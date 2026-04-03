import { View, StyleSheet } from "react-native";
import HeroSection from "../../components/appoint/Appointmentheros"; // adjust path if needed

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <HeroSection />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000", // matches your hero background
  },
});