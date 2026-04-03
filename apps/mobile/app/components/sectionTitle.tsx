import { Text, StyleSheet, View } from "react-native"

export default function SectionTitle({title}:{title:string}){

return(
<View style={styles.container}>
<Text style={styles.title}>{title}</Text>
</View>
)

}

const styles = StyleSheet.create({

container:{
paddingHorizontal:20,
marginTop:10,
marginBottom:10
},

title:{
fontSize:18,
fontFamily:"montserrat-bold",
color:"#333"
}

})