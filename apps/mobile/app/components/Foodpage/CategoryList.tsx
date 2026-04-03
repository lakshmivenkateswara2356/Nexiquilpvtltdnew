import { View, Text, Image, StyleSheet, FlatList, TouchableOpacity } from "react-native";

export default function CategoryList({ data, selected, onSelect }: any) {
  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={data}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.item}
          onPress={() => onSelect(item.id)}
        >
          {/* ✅ FIXED HERE */}
          <Image source={item.image} style={styles.image} />

          <Text
            style={[
              styles.text,
              selected === item.id && styles.activeText
            ]}
          >
            {item.name}
          </Text>

          {selected === item.id && <View style={styles.activeLine} />}
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    alignItems: "center",
    marginHorizontal: 12
  },

  image: {
    width: 60,
    height: 60,
    borderRadius: 30
  },

  text: {
    marginTop: 6,
    fontSize: 13
  },

  activeText: {
    color: "red"
  },

  activeLine: {
    height: 3,
    width: 20,
    backgroundColor: "red",
    marginTop: 4,
    borderRadius: 5
  }
});