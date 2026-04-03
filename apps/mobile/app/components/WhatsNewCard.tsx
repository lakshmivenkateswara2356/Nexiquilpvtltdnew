import {
View,
Text,
StyleSheet,
ImageBackground,
TouchableOpacity,
ImageSourcePropType,
Dimensions
} from "react-native"

import { LinearGradient } from "expo-linear-gradient"
import { Ionicons } from "@expo/vector-icons"
import { useRouter } from "expo-router"

const { width } = Dimensions.get("window")

type Props = {
image: ImageSourcePropType | string
title: string
subtitle?: string
link: string
}

export default function WhatsNewCard({ image, title, subtitle, link }: Props){

const router = useRouter()

return(

<TouchableOpacity
activeOpacity={0.9}
onPress={()=>router.push(link)}
style={styles.cardWrapper}
>

<ImageBackground
source={typeof image === "string" ? { uri: image } : image}
style={styles.card}
imageStyle={styles.image}
>

<LinearGradient
colors={["transparent","rgba(0,0,0,0.8)"]}
style={styles.overlay}
>

<View style={styles.row}>

<View style={styles.textArea}>

<Text style={styles.title}>{title}</Text>

<Text style={styles.subtitle}>
{subtitle ?? "Eat Smart — Subscribe Or Order Fresh In Minutes"}
</Text>

</View>

<View style={styles.circleBtn}>
<Ionicons name="arrow-forward" size={16} color="#000"/>
</View>

</View>

</LinearGradient>

</ImageBackground>

</TouchableOpacity>

)

}

const styles = StyleSheet.create({

cardWrapper:{
width: width * 0.92,
marginRight:16
},

card:{
height:260,
justifyContent:"flex-end",
borderRadius:20,
overflow:"hidden"
},

image:{
borderRadius:20
},

overlay:{
padding:18
},

row:{
flexDirection:"row",
alignItems:"center"
},

textArea:{
flex:1,
paddingRight:10
},

title:{
color:"#fff",
fontSize:18,
fontWeight:"700"
},

subtitle:{
color:"#ddd",
fontSize:13,
marginTop:4,
lineHeight:18
},

circleBtn:{
width:36,
height:36,
borderRadius:18,
backgroundColor:"#fff",
justifyContent:"center",
alignItems:"center"
}

})