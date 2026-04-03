import { View, Text, ImageBackground, StyleSheet, TouchableOpacity } from "react-native";
import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";

export default function RestaurantCard({ item, horizontal }) {

  return (

    <TouchableOpacity
      style={[
        styles.card,
        horizontal && styles.horizontalCard
      ]}
    >

      <ImageBackground
        source={
          typeof item.image === "string"
            ? { uri: item.image }
            : item.image
        }
        style={styles.image}
        imageStyle={{ borderRadius: 18 }}
      >

        <BlurView intensity={30} tint="light" style={styles.overlay}>

          <View style={styles.topRow}>
            <Text style={styles.title}>{item.name}</Text>

            <View style={styles.rating}>
              <Ionicons name="star" size={14} color="#FFC107" />
              <Text style={styles.ratingText}>{item.rating}</Text>
            </View>
          </View>

          <View style={styles.bottomRow}>
            <Text style={styles.location}>
              📍 {item.location}
            </Text>

            <Text style={styles.time}>
              {item.time}
            </Text>
          </View>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>View Menu</Text>
            <Ionicons name="arrow-forward" size={16} />
          </TouchableOpacity>

        </BlurView>

      </ImageBackground>

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({

  card: {
    height: 210,
    marginBottom: 16,
    paddingRight:8,
  },

  horizontalCard: {
    width: 260,
    marginRight: 16,
  },

  image: {
    flex: 1,
    justifyContent: "flex-end",
  },

  overlay: {
    padding: 12,
   borderRadius:23,
    shadowColor:'black',
    backgroundColor:"#00000072"
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },

  title: {
    fontSize: 15,
    fontFamily: "montserrat-semibold",
    color:"white",
  },

  rating: {
    flexDirection: "row",
    alignItems: "center",
  },

  ratingText: {
    marginLeft: 4,
    fontSize: 13,
    color:"white",
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
    color:"white",
  },

  location: {
    fontSize: 12,
    
    color: "#ffffff",
  },

  time: {
    fontSize: 12,
    color:"white",
  },

  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "white",
    padding: 6,
    borderRadius: 20,
  },

  buttonText: {
    fontSize: 10,
    padding:2,
    fontFamily: "montserrat-regular",
  },

});