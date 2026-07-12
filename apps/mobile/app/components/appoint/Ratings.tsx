import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Feather";

export default function RatingsSection() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [summary, setSummary] = useState<any>(null);

  useEffect(() => {
    const fetchRatings = async () => {
      const mockReviews = [
        {
          id: 1,
          name: "James Goshk",
          rating: 4,
          comment: "Very professional service.",
          likes: 12,
          dislikes: 1,
        },
        {
          id: 2,
          name: "Priya Sharma",
          rating: 5,
          comment: "Amazing experience.",
          likes: 20,
          dislikes: 0,
        },
      ];

      const mockSummary = {
        average: 4.5,
        totalReviews: 347,
      };

      setReviews(mockReviews);
      setSummary(mockSummary);
    };

    fetchRatings();
  }, []);

  if (!summary) return <Text style={{ padding: 20 }}>Loading...</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Ratings & Reviews</Text>

      <Text style={styles.avg}>
        {summary.average} <Text style={{ fontSize: 16 }}>/5</Text>
      </Text>

      <FlatList
        data={reviews}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>

            {/* Stars */}
            <View style={{ flexDirection: "row" }}>
              {[...Array(5)].map((_, i) => (
                <Icon
                  key={i}
                  name="star"
                  size={14}
                  color={i < item.rating ? "orange" : "#ccc"}
                />
              ))}
            </View>

            <Text style={styles.comment}>{item.comment}</Text>

            <View style={styles.actions}>
              <TouchableOpacity style={styles.actionBtn}>
                <Icon name="thumbs-up" size={14} />
                <Text>{item.likes}</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.actionBtn}>
                <Icon name="thumbs-down" size={14} />
                <Text>{item.dislikes}</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  header: { fontSize: 18, fontWeight: "600", marginBottom: 10 },

  avg: { fontSize: 32, fontWeight: "bold", marginBottom: 10 },

  card: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  name: { fontWeight: "600" },
  comment: { fontSize: 12, color: "#555", marginTop: 5 },

  actions: { flexDirection: "row", marginTop: 8, gap: 10 },

  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
});