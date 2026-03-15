import { View, Text, StyleSheet, TouchableOpacity } from "react-native"

export default function LifestyleTabs(){

return(

<View style={styles.container}>

<TouchableOpacity style={styles.tabActive}>
<Text style={styles.tabText}>Home</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.tab}>
<Text style={styles.tabText}>Food</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.tab}>
<Text style={styles.tabText}>Fashion</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.tab}>
<Text style={styles.tabText}>Events</Text>
</TouchableOpacity>

</View>

)

}

const styles = StyleSheet.create({

container:{
flexDirection:"row",
justifyContent:"space-around",
backgroundColor:"#ffffffaa",
margin:20,
padding:15,
borderRadius:30
},

tabActive:{
backgroundColor:"#3A8FC1",
padding:10,
borderRadius:20
},

tab:{
padding:10
},

tabText:{
color:"#000"
}

})