import { View, FlatList, StyleSheet, Text } from "react-native";
import { useState, useEffect } from "react";
import * as Location from "expo-location";

import InstantHeader from "../../components/Foodpage/InstantHeader";
import CategoryList from "../../components/Foodpage/CategoryList";
import RestaurantCard from "../../components/Foodpage/RestaurantCard";

import { categories } from "../../api/categories";
import { restaurants } from "../../api/restaurants";

export default function InstantOrderScreen() {

  const [selectedCategory, setSelectedCategory] = useState("pizza");
  const [location, setLocation] = useState("Fetching location...");

  /* LOCATION */
  useEffect(() => {
    (async () => {

      let { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        setLocation("Location denied");
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      const geo = await Location.reverseGeocodeAsync(loc.coords);

      if (geo.length > 0) {
        const place = geo[0];
        setLocation(`${place.city}, ${place.region}`);
      }

    })();
  }, []);

  /* FILTER RESTAURANTS */
  const filteredRestaurants = restaurants.filter(
    (r) => r.category === selectedCategory
  );

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <InstantHeader location={location} />

      

      {/* CATEGORY LIST */}
      <CategoryList
        data={categories}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />

      {/* MAIN SCROLL */}
      <FlatList
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}

        ListHeaderComponent={
          <>
            {/* HORIZONTAL RESTAURANTS */}
            <FlatList
              horizontal
              data={filteredRestaurants}
              keyExtractor={(item) => item.id}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                <RestaurantCard item={item} horizontal />
              )}
              contentContainerStyle={{ paddingLeft: 16 }}
            />

            {/* TITLE */}
            <Text style={styles.sectionTitle}>
              Restaurants Near You
            </Text>
          </>
        }

        data={filteredRestaurants}
        keyExtractor={(item) => item.id}

        numColumns={2}

        columnWrapperStyle={{
          justifyContent: "space-between",
          paddingHorizontal: 16,
        }}

        renderItem={({ item }) => (
          <RestaurantCard item={item} />
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },

  categoryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 16,
    marginTop: 10,
  },

  sectionTitle: {
    fontSize: 18,
    fontFamily: "montserrat-semibold",
    marginTop: 20,
    marginBottom: 12,
    marginHorizontal: 16,
  },

  sort: {
    fontSize: 14,
    color: "#777",
    fontFamily: "montserrat-medium",
  },

});