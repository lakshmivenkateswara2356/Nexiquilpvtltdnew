import {
View,
Text,
StyleSheet,
Image,
TouchableOpacity,
ImageSourcePropType
} from "react-native"

import { Ionicons } from "@expo/vector-icons"
import { useRouter } from "expo-router"

type Props = {
name: string
role: string
image: ImageSourcePropType | string
rating?: number
link: string
}

export default function AppointmentCard({
name,
role,
image,
rating,
link
}: Props){

const router = useRouter()

return(

<View style={styles.card}>

<Image
source={typeof image === "string" ? { uri: image } : image}
style={styles.image}
/>

<Text style={styles.name}>{name}</Text>

<Text style={styles.role}>{role}</Text>

<View style={styles.ratingRow}>
<Ionicons name="star" size={14} color="#FFA500"/>
<Text style={styles.rating}>{rating ?? 4.5}</Text>
</View>

<TouchableOpacity
style={styles.button}
onPress={()=>router.push(link)}
>
<Text style={styles.buttonText}>Book Appointment</Text>
</TouchableOpacity>

</View>

)

}

const styles = StyleSheet.create({

card:{
width:170,
backgroundColor:"#fff",
borderRadius:16,
padding:14,
marginRight:14,
shadowColor:"#000",
shadowOpacity:0.1,
shadowRadius:6,
elevation:3
},

image:{
width:60,
height:60,
borderRadius:30,
alignSelf:"center",
marginBottom:10
},

name:{
fontSize:14,
fontWeight:"700",
textAlign:"center"
},

role:{
fontSize:12,
color:"#777",
textAlign:"center",
marginTop:2
},

ratingRow:{
flexDirection:"row",
justifyContent:"center",
alignItems:"center",
marginTop:6
},

rating:{
marginLeft:4,
fontSize:12
},

button:{
marginTop:10,
backgroundColor:"#000",
paddingVertical:8,
borderRadius:20
},

buttonText:{
color:"#fff",
fontSize:12,
textAlign:"center",
fontWeight:"600"
}

})