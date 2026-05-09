import { View, Text, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function Demobusiness() {
  const { profile } = useLocalSearchParams();

  const data = profile ? JSON.parse(profile as string) : null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Business Profile</Text>

      <Text>Name: {data?.businessName}</Text>
      <Text>Owner: {data?.ownerName}</Text>
      <Text>Location: {data?.location}</Text>
      <Text>Price: ₹{data?.price}</Text>
      <Text>Rating: ⭐ {data?.rating}</Text>
      <Text>Category: {data?.category}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
});