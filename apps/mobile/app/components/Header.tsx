import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";

export default function Header() {
  return (
    <View style={styles.container}>
      
      {/* Left Text */}
      <View>
        <Text style={styles.hello}>Hello,</Text>
        <Text style={styles.name}>Avinash</Text>
      </View>

      {/* Right Icons */}
      <View style={styles.icons}>

        {/* Search */}
        <TouchableOpacity activeOpacity={0.8}>
          <BlurView intensity={0} tint="dark" style={styles.iconBtn}>
            
            <LinearGradient
              colors={[
                "rgba(255,255,255,0.35)",
                "rgba(213, 213, 213, 0.05)"
              ]}
              style={styles.shine}
            />

            <Ionicons name="search" size={18} color="#fff" />

          </BlurView>
        </TouchableOpacity>

        {/* Notifications */}
        <TouchableOpacity activeOpacity={0.8}>
          <BlurView intensity={0} tint="dark" style={styles.iconBtn}>

            <LinearGradient
              colors={[
                "rgba(255,255,255,0.35)",
                "rgba(255,255,255,0.05)"
              ]}
              style={styles.shine}
            />

            <Ionicons name="notifications-outline" size={18} color="#fff" />
            <View style={styles.dot} />

          </BlurView>
        </TouchableOpacity>

        {/* Profile */}
        <TouchableOpacity activeOpacity={0.8}>
          <BlurView intensity={0} tint="dark" style={styles.iconBtn}>

            <LinearGradient
              colors={[
                "rgba(255,255,255,0.35)",
                "rgba(255,255,255,0.05)"
              ]}
              style={styles.shine}
            />

            <Feather name="user" size={18} color="#fff" />

          </BlurView>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
    paddingHorizontal:20
  },

  hello:{
    color:"#fff",
    fontSize:14,
    fontFamily:"montserrat-regular"
  },

  name:{
    color:"#fff",
    fontSize:20,
    fontFamily:"montserrat-bold"
  },

  icons:{
    flexDirection:"row",
    gap:12
  },

  iconBtn:{
    width:42,
    height:42,
    borderRadius:21,
    overflow:"hidden",

    justifyContent:"center",
    alignItems:"center",

    backgroundColor:"rgba(255, 255, 255, 0.08)",

    borderWidth:1,
    borderColor:"rgba(255,255,255,0.35)",

    shadowColor:"#474747",
    shadowOpacity:0.35,
    shadowRadius:18,
    shadowOffset:{width:0,height:8},
    elevation:8
  },

  shine:{
    position:"absolute",
    top:0,
    left:0,
    right:0,
    height:"55%",
    borderTopLeftRadius:21,
    borderTopRightRadius:21
  },

  dot:{
    position:"absolute",
    top:7,
    right:8,
    width:6,
    height:6,
    borderRadius:5,
    backgroundColor:"#ff3b30"
  }

});