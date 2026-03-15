import { View, Text, StyleSheet, FlatList } from "react-native"
import { useEffect, useState } from "react"
import AppointmentCard from "./Appointmentdetails"

const localImage = require("../../assets/images/coloryhivimgs/dishon.png")

type Item = {
id: string
name: string
role: string
image: string | any
rating?: number
link: string
}

export default function AppointmentList(){

const [data,setData] = useState<Item[]>([])

useEffect(()=>{

const fetchDummyData = ()=>{

setTimeout(()=>{

const dummy = [

{
id:"1",
name:"Dr. Sarah",
role:"Nutrition Expert",
image:localImage,
rating:4.8,
link:"/appointment/1"
},

{
id:"2",
name:"Alex John",
role:"Fitness Trainer",
image:"https://randomuser.me/api/portraits/men/32.jpg",
rating:4.6,
link:"/appointment/2"
},

{
id:"3",
name:"Emma Watson",
role:"Diet Consultant",
image:"https://randomuser.me/api/portraits/women/45.jpg",
rating:4.7,
link:"/appointment/3"
}

]

setData(dummy)

},700)

}

fetchDummyData()

},[])

return(

<View>

<Text style={styles.title}>Book Appointment</Text>

<FlatList
data={data}
horizontal
showsHorizontalScrollIndicator={false}
keyExtractor={(item)=>item.id}
renderItem={({item})=>(
<AppointmentCard
name={item.name}
role={item.role}
image={item.image}
rating={item.rating}
link={item.link}
/>
)}
/>

</View>

)

}

const styles = StyleSheet.create({

title:{
fontSize:18,
fontWeight:"700",
marginLeft:20,
marginBottom:10
}

})